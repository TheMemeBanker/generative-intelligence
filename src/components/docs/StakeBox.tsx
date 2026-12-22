"use client";

import { useEffect, useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { useWalletModal } from "@solana/wallet-adapter-react-ui";
import { useStreamflowStaking } from "@/hooks/useStreamflowStaking";
import { getGenBalance } from "@/lib/getGenBalance";
import { ALCH_POOL_VERIFIED, STAKING_LIVE } from "@/lib/docs";

type Status = { tone: "info" | "ok" | "err"; text: string; tx?: string } | null;

function Form({ balance, onStake, busy, status, setStatus }: {
  balance: number | null;
  onStake: (n: number) => void;
  busy: boolean;
  status: Status;
  setStatus: (s: Status) => void;
}) {
  const { connected } = useWallet();
  const [amt, setAmt] = useState("");
  const n = Number(amt);
  return (
    <form
      className="stakebox"
      onSubmit={(e) => {
        e.preventDefault();
        if (connected && STAKING_LIVE) {
          if (!amt || !Number.isFinite(n) || n <= 0) return setStatus({ tone: "err", text: "Enter how much $GENERATE you want to stake." });
          if (balance !== null && n > balance) return setStatus({ tone: "err", text: "That is more $GENERATE than this wallet holds." });
        }
        onStake(n);
      }}
    >
      <div className="stakebox-head">
        <span className="k">STAKE</span>
        <b>Stake $GENERATE, earn $ALCH</b>
        <span className={`pill ${STAKING_LIVE ? "on" : ""}`}>{STAKING_LIVE ? "Live" : "Opening soon"}</span>
      </div>
      <table className="docs-table stakebox-table">
        <tbody>
          <tr>
            <td><label htmlFor="stake-amt">Amount to stake</label></td>
            <td>
              <div className="stakebox-input">
                <input
                  id="stake-amt"
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder="0.00"
                  value={amt}
                  onChange={(e) => { setAmt(e.target.value.replace(/[^0-9.]/g, "").replace(/(\..*)\./g, "$1")); setStatus(null); }}
                  aria-describedby="stake-status"
                />
                <span className="unit">$GENERATE</span>
                <button type="button" className="max" onClick={() => balance && setAmt(String(balance))} disabled={!balance}>MAX</button>
              </div>
            </td>
          </tr>
          <tr><td>Your balance</td><td>{!connected ? "Connect a wallet" : balance === null ? "Available once the $GENERATE CA is live" : `${balance.toLocaleString(undefined, { maximumFractionDigits: 2 })} $GENERATE`}</td></tr>
          <tr><td>You earn</td><td>$ALCH</td></tr>
          <tr><td>Reward pool</td><td>{Math.floor(ALCH_POOL_VERIFIED).toLocaleString()} $ALCH</td></tr>
        </tbody>
      </table>
      <button type="submit" className="docs-btn primary stakebox-go" disabled={busy}>
        {busy ? "Confirm in your wallet…" : "STAKE"}
      </button>
      <p id="stake-status" className={`stakebox-status ${status?.tone ?? ""}`} role="status" aria-live="polite">
        {status?.text ?? (!connected ? "Pressing STAKE connects your wallet first (Phantom or Solflare)." : null)}
        {status?.tx && <> <a className="link" href={`https://solscan.io/tx/${status.tx}`} target="_blank" rel="noopener noreferrer">View transaction ↗</a></>}
      </p>
    </form>
  );
}

/** Real staking: only mounted when GEN_CA and STAKE_POOL_ID are both set. */
function LiveStake() {
  const { connected } = useWallet();
  const { setVisible } = useWalletModal();
  const { stake, userBalance } = useStreamflowStaking();
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<Status>(null);
  return (
    <Form
      balance={connected ? userBalance : null}
      busy={busy}
      status={status}
      setStatus={setStatus}
      onStake={async (n) => {
        if (!connected) return setVisible(true);
        setBusy(true);
        try {
          const tx = await stake(n);
          setStatus({ tone: "ok", text: `Staked ${n.toLocaleString()} $GENERATE.`, tx: tx ?? undefined });
        } catch (e) {
          setStatus({ tone: "err", text: e instanceof Error ? e.message : "Staking failed. Nothing was sent." });
        } finally {
          setBusy(false);
        }
      }}
    />
  );
}

/** Before launch: same form, but it never builds a transaction. */
function PendingStake() {
  const { connected, publicKey } = useWallet();
  const { setVisible } = useWalletModal();
  const [balance, setBalance] = useState<number | null>(null);
  const [status, setStatus] = useState<Status>(null);
  const addr = publicKey?.toBase58();
  useEffect(() => {
    if (!addr) return;
    let on = true;
    getGenBalance(addr).then((b) => on && setBalance(b)).catch(() => {});
    return () => { on = false; };
  }, [addr]);
  return (
    <Form
      balance={connected ? balance : null}
      busy={false}
      status={status}
      setStatus={setStatus}
      onStake={() => {
        if (!connected) return setVisible(true);
        setStatus({ tone: "info", text: "Staking isn't open yet. It opens when the $GENERATE contract and its staking pool go live. Nothing was sent from your wallet." });
      }}
    />
  );
}

export default function StakeBox() {
  return STAKING_LIVE ? <LiveStake /> : <PendingStake />;
}
