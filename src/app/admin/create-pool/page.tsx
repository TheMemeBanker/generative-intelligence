"use client";

import { useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { useWalletModal } from "@solana/wallet-adapter-react-ui";
import { useConnection } from "@solana/wallet-adapter-react";
import { PublicKey } from "@solana/web3.js";
import { SolanaStakingClient } from "@streamflow/staking";
import { ICluster } from "@streamflow/common";
import BN from "bn.js";
import Link from "next/link";

import { GEN_CA as GEN_TOKEN_MINT } from "@/lib/docs";
const TOKEN_2022_PROGRAM_ID = "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb";

export default function CreatePoolPage() {
  const { connected, publicKey, wallet } = useWallet();
  const { setVisible } = useWalletModal();
  const { connection } = useConnection();

  const [isCreating, setIsCreating] = useState(false);
  const [result, setResult] = useState<{ poolId: string; txId: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [nonce, setNonce] = useState(() => Math.floor(Math.random() * 255));

  const handleCreatePool = async () => {
    if (!GEN_TOKEN_MINT) { setError("No $GENERATE contract address is set yet."); return; }
    if (!connected || !publicKey || !wallet?.adapter) {
      setVisible(true);
      return;
    }

    setIsCreating(true);
    setError(null);
    setResult(null);

    try {
      const client = new SolanaStakingClient({
        clusterUrl: connection.rpcEndpoint,
        cluster: ICluster.Mainnet,
      });

      console.log("Creating staking pool with Token-2022 support...");

      const poolResult = await client.createStakePool(
        {
          mint: new PublicKey(GEN_TOKEN_MINT || "11111111111111111111111111111111"),
          maxWeight: new BN(1_000_000_000), // 1x multiplier (scaled by 10^9)
          maxDuration: new BN(365 * 24 * 60 * 60), // 1 year max
          minDuration: new BN(24 * 60 * 60), // Minimum 1 day (required by Streamflow)
          unstakePeriod: new BN(0), // Instant unstake
          permissionless: true,
          freezeStakeMint: false,
          maxTotalStakeCumulative: new BN(0), // Unlimited
          expiryTs: new BN(0), // Never expires
          autoUnstake: false,
          nonce: nonce,
          tokenProgramId: new PublicKey(TOKEN_2022_PROGRAM_ID),
        },
        {
          invoker: wallet.adapter as any,
        }
      );

      console.log("Pool created:", poolResult);
      setResult({
        poolId: poolResult.metadataId.toString(),
        txId: poolResult.txId,
      });
    } catch (err) {
      console.error("Error creating pool:", err);
      setError(err instanceof Error ? err.message : "Failed to create pool");
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#03051a] p-8">
      <div className="max-w-2xl mx-auto">
        <Link href="/stake" className="text-orange-500 hover:underline mb-8 inline-block">
          ← Back to Staking
        </Link>

        <h1 className="text-3xl font-bold text-white mb-2">Create Staking Pool</h1>
        <p className="text-gray-400 mb-8">
          Create a new Streamflow staking pool for $GENERATE with Token-2022 support.
        </p>

        <div className="bg-[#090c24] border border-[#2a3166] rounded-xl p-6 mb-6">
          <h2 className="text-xl font-semibold text-white mb-4">Pool Configuration</h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Token Mint:</span>
              <span className="text-white font-mono text-xs">{GEN_TOKEN_MINT || "Not set (CA coming soon)"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Token Program:</span>
              <span className="text-orange-500">Token-2022</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Max Stake Duration:</span>
              <span className="text-white">365 days</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Min Stake Duration:</span>
              <span className="text-white">1 day</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Unstake Period:</span>
              <span className="text-white">Instant</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Permissionless:</span>
              <span className="text-green-500">Yes</span>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-[#2a3166] mt-3">
              <span className="text-gray-400">Pool Nonce:</span>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={nonce}
                  onChange={(e) => setNonce(parseInt(e.target.value) || 0)}
                  className="w-32 bg-[#03051a] border border-[#2a3166] rounded px-2 py-1 text-white text-right"
                />
                <button
                  onClick={() => setNonce(Math.floor(Math.random() * 255))}
                  className="text-xs text-orange-500 hover:underline"
                >
                  Random
                </button>
              </div>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-6">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {result && (
          <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-6 mb-6">
            <h3 className="text-green-400 font-semibold mb-3">Pool Created Successfully!</h3>
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-gray-400">Pool ID:</span>
                <p className="text-white font-mono break-all">{result.poolId}</p>
              </div>
              <div>
                <span className="text-gray-400">Transaction:</span>
                <a
                  href={`https://solscan.io/tx/${result.txId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-500 hover:underline break-all block"
                >
                  {result.txId}
                </a>
              </div>
            </div>
            <div className="mt-4 p-3 bg-[#03051a] rounded-lg">
              <p className="text-yellow-400 text-sm font-semibold mb-2">Next Steps:</p>
              <ol className="text-gray-300 text-sm space-y-1 list-decimal list-inside">
                <li>Copy the Pool ID above</li>
                <li>Update STAKING_POOL_ID in the code</li>
                <li>Create a reward pool to fund staking rewards</li>
              </ol>
            </div>
          </div>
        )}

        <button
          onClick={handleCreatePool}
          disabled={isCreating}
          className={`w-full py-4 rounded-xl font-bold text-base transition-all flex items-center justify-center gap-2 ${
            isCreating
              ? "bg-[#2a3166] text-gray-500 cursor-not-allowed"
              : "bg-orange-500 hover:bg-orange-400 text-[#050822]"
          }`}
        >
          {isCreating ? (
            <>
              <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Creating Pool...
            </>
          ) : connected ? (
            "Create Staking Pool"
          ) : (
            "Connect Wallet to Create Pool"
          )}
        </button>

        <p className="text-gray-500 text-xs mt-4 text-center">
          This will create a new staking pool on Streamflow with Token-2022 support.
          You will need to approve the transaction in your wallet.
        </p>
      </div>
    </main>
  );
}
