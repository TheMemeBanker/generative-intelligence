"use client";

import { useState } from "react";

interface StakeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStake: (amount: number) => Promise<string | null>;
  walletBalance: number;
}

export default function StakeModal({ isOpen, onClose, onStake, walletBalance }: StakeModalProps) {
  const [amount, setAmount] = useState("");
  const [isStaking, setIsStaking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleStake = async () => {
    const stakeAmount = parseFloat(amount);
    if (isNaN(stakeAmount) || stakeAmount <= 0) {
      setError("Please enter a valid amount");
      return;
    }

    if (stakeAmount > walletBalance) {
      setError("Insufficient balance");
      return;
    }

    setError(null);
    setSuccess(null);
    setIsStaking(true);

    try {
      const txId = await onStake(stakeAmount);
      if (txId) {
        setSuccess(`Staked successfully! TX: ${txId.slice(0, 8)}...`);
        setAmount("");
        setTimeout(() => {
          onClose();
          setSuccess(null);
        }, 2000);
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Staking failed. Please try again.";
      setError(errorMessage);
    } finally {
      setIsStaking(false);
    }
  };

  const handleMaxClick = () => {
    setAmount(walletBalance.toString());
    setError(null);
  };

  const handleClose = () => {
    if (!isStaking) {
      setAmount("");
      setError(null);
      setSuccess(null);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={handleClose} />

      {/* Modal */}
      <div className="relative bg-[#090c24] border border-[#2a3166] rounded-t-2xl sm:rounded-2xl w-full sm:max-w-md sm:mx-4 overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-[#2a3166] sticky top-0 bg-[#090c24]">
          <h2 className="text-lg sm:text-xl font-bold text-white">Stake $GENERATE</h2>
          <button onClick={handleClose} disabled={isStaking} className="text-gray-500 hover:text-white transition-colors p-1 disabled:opacity-50">
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6">
          {/* Success Message */}
          {success && (
            <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-3 mb-4">
              <p className="text-green-400 text-xs sm:text-sm">{success}</p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3 mb-4">
              <p className="text-red-400 text-xs sm:text-sm">{error}</p>
            </div>
          )}

          {/* Balance */}
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <span className="text-gray-500 text-xs sm:text-sm">Available Balance</span>
            <span className="text-white font-medium text-sm sm:text-base">
              {walletBalance.toLocaleString(undefined, { maximumFractionDigits: 2 })} $GENERATE
            </span>
          </div>

          {/* Input */}
          <div className="relative mb-4 sm:mb-6">
            <input
              type="number"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setError(null);
              }}
              placeholder="0.00"
              disabled={isStaking}
              className="w-full px-3 sm:px-4 py-3 sm:py-4 bg-[#03051a] border border-[#2a3166] rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 transition-colors text-xl sm:text-2xl font-bold disabled:opacity-50"
            />
            <button
              onClick={handleMaxClick}
              disabled={isStaking}
              className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 px-2.5 sm:px-3 py-1 sm:py-1.5 bg-orange-500/20 text-orange-500 text-xs sm:text-sm font-medium rounded-lg hover:bg-orange-500/30 transition-colors active:scale-95 disabled:opacity-50"
            >
              MAX
            </button>
          </div>

          {/* Info */}
          <div className="bg-[#03051a] rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 space-y-2 sm:space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-500 text-xs sm:text-sm">APY</span>
              <span className="text-orange-500 font-bold text-sm sm:text-base">5%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-500 text-xs sm:text-sm">Est. Daily Rewards</span>
              <span className="text-white font-medium text-sm sm:text-base">
                {amount ? ((parseFloat(amount) * 0.05) / 365).toFixed(4) : "0.0000"} $GENERATE
              </span>
            </div>
          </div>

          {/* Button */}
          <button
            onClick={handleStake}
            disabled={!amount || parseFloat(amount) <= 0 || isStaking}
            className={`w-full py-3 sm:py-4 rounded-xl font-bold text-sm sm:text-base transition-all flex items-center justify-center gap-2 active:scale-[0.98] ${
              amount && parseFloat(amount) > 0 && !isStaking
                ? "bg-orange-500 hover:bg-orange-400 text-[#050822] shadow-lg shadow-orange-500/25"
                : "bg-[#2a3166] text-gray-500 cursor-not-allowed"
            }`}
          >
            {isStaking ? (
              <>
                <svg className="animate-spin w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Staking...
              </>
            ) : (
              "Stake $GENERATE"
            )}
          </button>
        </div>

        {/* Safe area padding for mobile */}
        <div className="h-4 sm:hidden" />
      </div>
    </div>
  );
}
