// lib/wagmi.ts
import { createConfig, http } from 'wagmi';
import { mainnet } from 'wagmi/chains';
import { injected } from '@wagmi/connectors';

// Get the RPC URL from environment variables.
const rpcUrl = process.env.NEXT_PUBLIC_RPC_URL;

if (!rpcUrl) {
  // This will remind you to add the RPC URL to your .env.local file.
  throw new Error("Missing NEXT_PUBLIC_RPC_URL environment variable. Please add it to your .env.local file.");
}

export const wagmiConfig = createConfig({
  chains: [mainnet],
  connectors: [
    injected(), // This is the connector for MetaMask
  ],
  transports: {
    [mainnet.id]: http(rpcUrl),
  },
  ssr: true, // This is important for Next.js App Router
});