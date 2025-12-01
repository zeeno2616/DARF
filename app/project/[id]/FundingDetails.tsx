// app/project/[id]/FundingDetails.tsx
"use client";

import React, { useState } from 'react';
import { 
  useBalance, 
  useSendTransaction, 
  useWaitForTransactionReceipt 
} from 'wagmi';
import { parseEther } from 'viem';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Copy } from 'lucide-react';
import { Input } from '@/components/ui/input';

// Define the type for the project prop, matching the data structure from the server
type Project = {
  id: string;
  title: string;
  description: string;
  funding_goal: number;
  funding_received: number;
  wallet_address?: `0x${string}`;
};

interface FundingDetailsProps {
  project: Project;
}

export default function FundingDetails({ project }: FundingDetailsProps) {
  const [isCopied, setIsCopied] = useState(false);
  const [amount, setAmount] = useState('');
  const hasAddress = !!project.wallet_address;

  // Fetch wallet balance only if the address is valid
  const { data: balance, isLoading: isBalanceLoading } = useBalance({
    address: project.wallet_address,
  });
  
  const { 
    data: hash, 
    isPending: isSendPending, 
    sendTransaction, 
    error 
  } = useSendTransaction();

  const { 
    isLoading: isConfirming, 
    isSuccess: isConfirmed 
  } = useWaitForTransactionReceipt({ 
    hash, 
  });

  // Handle copying the wallet address
  const handleCopyAddress = () => {
    if (hasAddress) {
      navigator.clipboard.writeText(project.wallet_address!);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };
  
  const handleFundProject = async () => {
    if (!amount || !hasAddress) return;
    
    const value = parseEther(amount);
    sendTransaction({ to: project.wallet_address!, value });
  };

  const percentFunded = project.funding_goal > 0 ? Math.round((project.funding_received / project.funding_goal) * 100) : 0;

  return (
    <Card className="bg-white/10 backdrop-blur-md border border-purple-400/20 shadow-lg text-white">
      <CardHeader>
        <CardTitle>Funding Status</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Funding Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-300">Progress</span>
            <span className="font-medium text-purple-300">{percentFunded}%</span>
          </div>
          <Progress value={percentFunded} className="h-2 [&>div]:bg-purple-400" />
          <div className="flex justify-between text-xs text-gray-400">
            <span>${project.funding_received.toLocaleString()}</span>
            <span>${project.funding_goal.toLocaleString()}</span>
          </div>
        </div>

        {/* Live Balance */}
        <div className="space-y-2">
          <p className="text-sm font-medium">Live Wallet Balance</p>
          <div className="text-2xl font-bold font-mono">
            {hasAddress ? (
              isBalanceLoading ? 'Loading...' : `${parseFloat(balance?.formatted || '0').toFixed(4)} ${balance?.symbol || ''}`
            ) : (
              <span className="text-gray-400 text-base">Not available</span>
            )}
          </div>
        </div>

        {/* Wallet Address */}
        <div className="space-y-2">
          <p className="text-sm font-medium">Funding Address</p>
          <div className="flex items-center gap-2 p-2 bg-black/30 rounded-md">
            <code className="text-sm font-mono truncate">
              {hasAddress ? project.wallet_address : "No address set"}
            </code>
            <Button onClick={handleCopyAddress} size="icon" variant="ghost" className="h-8 w-8 flex-shrink-0" disabled={!hasAddress}>
              <Copy className="h-4 w-4" />
            </Button>
          </div>
          {isCopied && <p className="text-xs text-green-400 text-center">Address copied!</p>}
        </div>

        {/* Funding Input & Button */}
        <div className="space-y-3 pt-2">
          <div className="space-y-1">
            <label htmlFor="amount" className="text-sm font-medium">Amount (ETH)</label>
            <Input 
              id="amount" 
              type="number"
              placeholder="0.05"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-black/30 border-purple-400/30 text-white placeholder:text-gray-500"
              disabled={!hasAddress || isSendPending}
            />
          </div>
          <Button 
            onClick={handleFundProject} 
            className="w-full bg-purple-600 hover-bg-purple-700 font-bold" 
            disabled={!hasAddress || isSendPending || !amount}
          >
            {isSendPending ? 'Confirming in wallet...' : 'Fund Project'}
          </Button>
          
          {isConfirming && <div className="text-xs text-amber-400 text-center">Waiting for confirmation...</div>}
          
          {isConfirmed && (
            <div className="text-xs text-green-400 text-center">
              <p>Transaction confirmed!</p>
              {hash && 
                <a href={`https://etherscan.io/tx/${hash}`} target="_blank" rel="noopener noreferrer" className="underline hover:text-green-300">
                  View on Etherscan
                </a>
              }
            </div>
          )}
          
          {error && (
            <div className="text-xs text-red-400 text-center break-words">
              <p>Error: {error.message}</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
