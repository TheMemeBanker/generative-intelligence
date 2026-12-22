"use client";

import { FC, ReactNode } from "react";
import WalletProvider from "@/components/WalletProvider";

interface ProvidersProps {
  children: ReactNode;
}

// Rendered on the server too, so every page's content is in the static HTML.
// The wallet adapters only touch window inside effects, which run client-side.
const Providers: FC<ProvidersProps> = ({ children }) => {
  return <WalletProvider>{children}</WalletProvider>;
};

export default Providers;
