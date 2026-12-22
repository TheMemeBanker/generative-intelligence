// Client-side $GENERATE balance read. Ported from the former /api/balance route so the
// site can be fully static (GitHub Pages). Uses keyless, CORS-friendly public RPCs —
// no secrets, no server needed.
import { GEN_CA as GEN_TOKEN_MINT } from "@/lib/docs";
const RPC_ENDPOINTS = [
  "https://api.mainnet-beta.solana.com",
  "https://rpc.ankr.com/solana",
];

export async function getGenBalance(wallet: string): Promise<number | null> {
  if (!GEN_TOKEN_MINT) return null; // no CA set yet
  for (const rpcUrl of RPC_ENDPOINTS) {
    try {
      const response = await fetch(rpcUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "getTokenAccountsByOwner",
          params: [wallet, { mint: GEN_TOKEN_MINT }, { encoding: "jsonParsed" }],
        }),
      });
      if (!response.ok) continue;
      const data = await response.json();
      if (data.error) continue;
      if (data.result?.value?.length > 0) {
        let total = 0;
        for (const account of data.result.value) {
          total += account.account.data.parsed.info.tokenAmount.uiAmount || 0;
        }
        return total;
      }
      return 0;
    } catch {
      /* try next endpoint */
    }
  }
  return 0;
}
