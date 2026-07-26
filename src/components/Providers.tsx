"use client";

import { FC, ReactNode } from "react";
import dynamic from "next/dynamic";

// Dynamically import WalletProvider with no SSR
const WalletProvider = dynamic(
  () => import("@/components/WalletProvider"),
  { ssr: false }
);

interface ProvidersProps {
  children: ReactNode;
}

const Providers: FC<ProvidersProps> = ({ children }) => {
  return <WalletProvider>{children}</WalletProvider>;
};

export default Providers;
