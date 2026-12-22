"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useWallet, useConnection } from "@solana/wallet-adapter-react";
import { PublicKey } from "@solana/web3.js";
import { SolanaStakingClient } from "@streamflow/staking";
import { ICluster } from "@streamflow/common";
import BN from "bn.js";

// Streamflow stake pool: single source in src/lib/docs.ts (empty until the $GENERATE pool exists)
import { ALCH_CA, STAKE_POOL_ID as STAKING_POOL_ID } from "@/lib/docs";
export { STAKING_POOL_ID };

// $GENERATE token mint address
export { GEN_CA as GEN_TOKEN_MINT } from "@/lib/docs";
import { GEN_CA } from "@/lib/docs";

function genMint(): PublicKey {
  if (!GEN_CA) throw new Error("$GENERATE contract address is not set yet");
  return new PublicKey(GEN_CA);
}

// Token-2022 program ID (Token Extensions) - $GENERATE uses this program
export const TOKEN_2022_PROGRAM_ID = "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb";

// Streamflow staking URL (fallback)
export const STREAMFLOW_STAKING_URL = `https://app.streamflow.finance/staking/solana/mainnet/${STAKING_POOL_ID}`;

// Token decimals for $GENERATE (pump.fun tokens are 6 decimals)
const TOKEN_DECIMALS = 6;
const DECIMAL_MULTIPLIER = Math.pow(10, TOKEN_DECIMALS);

interface StakeEntryData {
  nonce: number;
  amount: number;
  publicKey: string;
}

interface StakingData {
  totalPoolStaked: number;
  userStaked: number;
  pendingRewards: number;
  userBalance: number;
  apy: number;
  isLoading: boolean;
  error: string | null;
  stakeEntries: StakeEntryData[];
}

interface UseStreamflowStakingReturn extends StakingData {
  stake: (amount: number) => Promise<string | null>;
  unstake: (amount: number) => Promise<string | null>;
  claimRewards: () => Promise<string | null>;
  refreshData: () => Promise<void>;
  openStreamflow: () => void;
}

export function useStreamflowStaking(): UseStreamflowStakingReturn {
  const { connection } = useConnection();
  const { publicKey, signTransaction, signAllTransactions, wallet } = useWallet();

  const [stakingData, setStakingData] = useState<StakingData>({
    totalPoolStaked: 0,
    userStaked: 0,
    pendingRewards: 0,
    userBalance: 0,
    apy: 5,
    isLoading: true,
    error: null,
    stakeEntries: [],
  });

  // Initialize Streamflow client
  const client = useMemo(() => {
    try {
      return new SolanaStakingClient({
        clusterUrl: connection.rpcEndpoint,
        cluster: ICluster.Mainnet,
      });
    } catch (err) {
      console.error("Failed to create Streamflow client:", err);
      return null;
    }
  }, [connection.rpcEndpoint]);

  // Fetch user's $GENERATE balance using server-side API to avoid CORS issues
  const fetchUserBalance = useCallback(async (): Promise<number> => {
    if (!publicKey) {
      console.log("No publicKey available");
      return 0;
    }

    const walletAddress = publicKey.toString();
    console.log("=== FETCHING $GENERATE BALANCE ===");
    console.log("Wallet:", walletAddress);

    // Client-side balance read (was an /api/balance route; now static-friendly via public RPC)
    try {
      const { getGenBalance } = await import("../lib/getGenBalance");
      const balance = await getGenBalance(walletAddress);
      if (balance !== undefined && balance !== null) {
        console.log("=== BALANCE:", balance, "===");
        return balance;
      }
    } catch (err) {
      console.log("client balance read failed:", err);
    }

    // Fallback: Try using the connection object directly
    if (connection) {
      console.log("Trying connection object fallback...");
      try {
        const tokenMint = genMint();
        const accounts = await connection.getParsedTokenAccountsByOwner(
          publicKey,
          { mint: tokenMint }
        );

        if (accounts.value.length > 0) {
          let totalBalance = 0;
          for (const account of accounts.value) {
            const uiAmount = account.account.data.parsed.info.tokenAmount.uiAmount || 0;
            totalBalance += uiAmount;
          }
          console.log("=== CONNECTION FALLBACK BALANCE:", totalBalance, "===");
          return totalBalance;
        }
      } catch (err) {
        console.log("Connection fallback failed:", err);
      }
    }

    console.log("=== NO $GENERATE BALANCE FOUND ===");
    return 0;
  }, [publicKey, connection]);

  // Fetch staking data
  const refreshData = useCallback(async () => {
    setStakingData(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const userBalance = await fetchUserBalance();

      let totalPoolStaked = 0;
      let userStaked = 0;
      let pendingRewards = 0;
      const stakeEntries: StakeEntryData[] = [];

      if (client) {
        // Fetch pool data
        try {
          const pool = await client.getStakePool(STAKING_POOL_ID);
          if (pool && pool.totalStake) {
            totalPoolStaked = new BN(pool.totalStake).toNumber() / DECIMAL_MULTIPLIER;
          }
        } catch (err) {
          console.log("Could not fetch pool data:", err);
        }

        // Fetch user's stake entries if connected
        if (publicKey) {
          try {
            const entries = await client.searchStakeEntries({
              stakePool: new PublicKey(STAKING_POOL_ID),
              payer: publicKey,
            });

            for (const entry of entries) {
              const amount = entry.account.amount
                ? new BN(entry.account.amount).toNumber() / DECIMAL_MULTIPLIER
                : 0;
              userStaked += amount;
              stakeEntries.push({
                nonce: entry.account.nonce || 0,
                amount,
                publicKey: entry.publicKey.toString(),
              });
            }
          } catch (err) {
            console.log("Could not fetch stake entries:", err);
          }

          // Calculate estimated pending rewards based on staking time
          // This is a simplified calculation - real rewards depend on pool configuration
          if (userStaked > 0) {
            // Estimate rewards: staked amount * APY * (days staked / 365)
            // For simplicity, we assume rewards accrue daily at 5% APY
            // The actual claimable amount should come from the blockchain
            try {
              const rewardPools = await client.searchRewardPools({
                stakePool: new PublicKey(STAKING_POOL_ID),
              });

              // For now, show estimated rewards based on current stake
              // The actual claim will use the blockchain's calculated amount
              if (rewardPools.length > 0) {
                // Placeholder for estimated rewards - in production this would
                // come from the reward entries
                pendingRewards = 0; // Will be populated when user has actual claimable rewards
              }
            } catch (err) {
              console.log("Could not fetch reward pools:", err);
            }
          }
        }
      }

      setStakingData({
        totalPoolStaked,
        userStaked,
        pendingRewards,
        userBalance,
        apy: 5,
        isLoading: false,
        error: null,
        stakeEntries,
      });
    } catch (err) {
      console.error("Failed to fetch staking data:", err);
      setStakingData(prev => ({
        ...prev,
        isLoading: false,
        error: "Failed to fetch staking data",
      }));
    }
  }, [client, publicKey, fetchUserBalance]);

  // Refresh on mount and when wallet changes
  useEffect(() => {
    refreshData();
  }, [refreshData]);

  // Also refresh when publicKey changes (wallet connects/disconnects)
  useEffect(() => {
    if (publicKey) {
      console.log("Wallet connected:", publicKey.toString());
      refreshData();
    }
  }, [publicKey]); // eslint-disable-line react-hooks/exhaustive-deps

  // Open Streamflow as fallback
  const openStreamflow = useCallback(() => {
    window.open(STREAMFLOW_STAKING_URL, "_blank");
  }, []);

  // Stake tokens
  const stake = useCallback(async (amount: number): Promise<string | null> => {
    if (!client || !publicKey || !signTransaction || !signAllTransactions || !wallet?.adapter) {
      throw new Error("Wallet not connected");
    }

    try {
      // Find the next available nonce for stake entry
      const existingEntries = await client.searchStakeEntries({
        stakePool: new PublicKey(STAKING_POOL_ID),
        payer: publicKey,
      });

      const usedNonces = existingEntries.map(e => e.account.nonce || 0);
      let nonce = 0;
      while (usedNonces.includes(nonce)) {
        nonce++;
      }

      const amountBN = new BN(Math.floor(amount * DECIMAL_MULTIPLIER));

      const result = await client.stake(
        {
          stakePool: new PublicKey(STAKING_POOL_ID),
          stakePoolMint: genMint(),
          amount: amountBN,
          duration: new BN(24 * 60 * 60), // Minimum 1 day duration
          nonce,
          tokenProgramId: new PublicKey(TOKEN_2022_PROGRAM_ID), // $GENERATE uses Token-2022
        },
        {
          invoker: wallet.adapter as any,
        }
      );

      // Refresh data after staking
      await refreshData();

      return result.txId;
    } catch (err) {
      console.error("Staking failed:", err);
      throw err;
    }
  }, [client, publicKey, signTransaction, signAllTransactions, wallet, refreshData]);

  // Unstake tokens
  const unstake = useCallback(async (amount: number): Promise<string | null> => {
    if (!client || !publicKey || !wallet?.adapter) {
      throw new Error("Wallet not connected");
    }

    if (stakingData.stakeEntries.length === 0) {
      throw new Error("No stake entries found");
    }

    try {
      // Use the first stake entry's nonce
      const entry = stakingData.stakeEntries[0];

      const result = await client.unstake(
        {
          stakePool: new PublicKey(STAKING_POOL_ID),
          stakePoolMint: genMint(),
          nonce: entry.nonce,
          shouldClose: true,
          tokenProgramId: new PublicKey(TOKEN_2022_PROGRAM_ID), // $GENERATE uses Token-2022
        },
        {
          invoker: wallet.adapter as any,
        }
      );

      // Refresh data after unstaking
      await refreshData();

      return result.txId;
    } catch (err) {
      console.error("Unstaking failed:", err);
      throw err;
    }
  }, [client, publicKey, wallet, stakingData.stakeEntries, refreshData]);

  // Claim rewards
  const claimRewards = useCallback(async (): Promise<string | null> => {
    if (!client || !publicKey || !wallet?.adapter) {
      throw new Error("Wallet not connected");
    }

    if (stakingData.stakeEntries.length === 0) {
      throw new Error("No stake entries found");
    }

    try {
      // Get reward pools to find the nonce
      const rewardPools = await client.searchRewardPools({
        stakePool: new PublicKey(STAKING_POOL_ID),
      });

      if (rewardPools.length === 0) {
        throw new Error("No reward pools found");
      }

      const entry = stakingData.stakeEntries[0];
      const rewardPool = rewardPools[0];

      const result = await client.claimRewards(
        {
          stakePool: new PublicKey(STAKING_POOL_ID),
          stakePoolMint: genMint(),
          depositNonce: entry.nonce,
          rewardPoolNonce: rewardPool.account.nonce || 0,
          rewardMint: new PublicKey(ALCH_CA), // rewards are paid in $ALCH
          rewardPoolType: "fixed",
          tokenProgramId: new PublicKey(TOKEN_2022_PROGRAM_ID), // $GENERATE uses Token-2022
        },
        {
          invoker: wallet.adapter as any,
        }
      );

      // Refresh data after claiming
      await refreshData();

      return result.txId;
    } catch (err) {
      console.error("Claiming rewards failed:", err);
      throw err;
    }
  }, [client, publicKey, wallet, stakingData.stakeEntries, refreshData]);

  return {
    ...stakingData,
    stake,
    unstake,
    claimRewards,
    refreshData,
    openStreamflow,
  };
}
