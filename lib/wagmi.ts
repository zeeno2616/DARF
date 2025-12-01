// lib/wagmi.ts
import { createConfig, http } from 'wagmi';
import { mainnet, sepolia } from 'wagmi/chains';
import { injected } from '@wagmi/connectors';

// Get the RPC URL from environment variables.
const rpcUrl = process.env.NEXT_PUBLIC_RPC_URL;

if (!rpcUrl) {
  // This will remind you to add the RPC URL to your .env.local file.
  throw new Error("Missing NEXT_PUBLIC_RPC_URL environment variable. Please add it to your .env.local file.");
}

export const wagmiConfig = createConfig({
  chains: [mainnet, sepolia], // Using both mainnet and sepolia for flexibility
  connectors: [
    injected(), // This is the modern, preferred connector for browser wallets like MetaMask
  ],
  transports: {
    [mainnet.id]: http(rpcUrl),
    [sepolia.id]: http(rpcUrl), // Your RPC URL must support the chains you configure here
  },
  ssr: true, // This is important for Next.js App Router
});