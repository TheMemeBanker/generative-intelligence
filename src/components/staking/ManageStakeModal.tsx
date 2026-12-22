"use client";

import { useState } from "react";

interface ManageStakeModalProps {
  isOpen: boolean;
  onClose: () => void;
  stakedAmount: number;
  pendingRewards: number;
  onUnstake: (amount: number) => Promise<string | null>;
  onClaimRewards: () => Promise<string | null>;
}

export default function ManageStakeModal({
  isOpen,
  onClose,
  stakedAmount,
  pendingRewards,
  onUnstake,
  onClaimRewards,
}: ManageStakeModalProps) {
  const [unstakeAmount, setUnstakeAmount] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState<"unstake" | "claim">("unstake");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleUnstake = async () => {
    const amount = parseFloat(unstakeAmount);
    if (isNaN(amount) || amount <= 0) {
      setError("Please enter a valid amount");
      return;
    }

    if (amount > stakedAmount) {
      setError("Amount exceeds staked balance");
      return;
    }

    setError(null);
    setSuccess(null);
    setIsProcessing(true);

    try {
      const txId = await onUnstake(amount);
      if (txId) {
        setSuccess(`Unstaked successfully! TX: ${txId.slice(0, 8)}...`);
        setUnstakeAmount("");
        setTimeout(() => {
          onClose();
          setSuccess(null);
        }, 2000);
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Unstaking failed. Please try again.";
      setError(errorMessage);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClaimRewards = async () => {
    if (pendingRewards <= 0) {
      setError("No rewards to claim");
      return;
    }

    setError(null);
    setSuccess(null);
    setIsProcessing(true);

    try {
      const txId = await onClaimRewards();
      if (txId) {
        setSuccess(`Claimed successfully! TX: ${txId.slice(0, 8)}...`);
        setTimeout(() => {
          onClose();
          setSuccess(null);
        }, 2000);
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Claiming failed. Please try again.";
      setError(errorMessage);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleMaxClick = () => {
    setUnstakeAmount(stakedAmount.toString());
    setError(null);
  };

  const handleClose = () => {
    if (!isProcessing) {
      setUnstakeAmount("");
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
          <h2 className="text-lg sm:text-xl font-bold text-white">Manage Stake</h2>
          <button onClick={handleClose} disabled={isProcessing} className="text-gray-500 hover:text-white transition-colors p-1 disabled:opacity-50">
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-3 sm:p-4 pb-0">
          <button
            onClick={() => {
              setActiveTab("unstake");
              setError(null);
              setSuccess(null);
            }}
            disabled={isProcessing}
            className={`flex-1 py-2 sm:py-2.5 px-3 sm:px-4 rounded-lg text-xs sm:text-sm font-medium transition-all active:scale-[0.98] disabled:opacity-50 ${
              activeTab === "unstake"
                ? "bg-orange-500 text-[#050822]"
                : "bg-[#0e1230] text-gray-400 hover:text-white"
            }`}
          >
            Unstake
          </button>
          <button
            onClick={() => {
              setActiveTab("claim");
              setError(null);
              setSuccess(null);
            }}
            disabled={isProcessing}
            className={`flex-1 py-2 sm:py-2.5 px-3 sm:px-4 rounded-lg text-xs sm:text-sm font-medium transition-all active:scale-[0.98] disabled:opacity-50 ${
              activeTab === "claim"
                ? "bg-orange-500 text-[#050822]"
                : "bg-[#0e1230] text-gray-400 hover:text-white"
            }`}
          >
            Claim Rewards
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

          {activeTab === "unstake" ? (
            <>
              {/* Staked Balance */}
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <span className="text-gray-500 text-xs sm:text-sm">Currently Staked</span>
                <span className="text-white font-medium text-sm sm:text-base">
                  {stakedAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })} $GENERATE
                </span>
              </div>

              {/* Amount Input */}
              <div className="relative mb-4 sm:mb-6">
                <input
                  type="number"
                  value={unstakeAmount}
                  onChange={(e) => {
                    setUnstakeAmount(e.target.value);
                    setError(null);
                  }}
                  placeholder="0.00"
                  disabled={isProcessing}
                  className="w-full px-3 sm:px-4 py-3 sm:py-4 bg-[#03051a] border border-[#2a3166] rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-orange-500/50 transition-colors text-xl sm:text-2xl font-bold disabled:opacity-50"
                />
                <button
                  onClick={handleMaxClick}
                  disabled={isProcessing}
                  className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 px-2.5 sm:px-3 py-1 sm:py-1.5 bg-orange-500/20 text-orange-500 text-xs sm:text-sm font-medium rounded-lg hover:bg-orange-500/30 transition-colors active:scale-95 disabled:opacity-50"
                >
                  MAX
                </button>
              </div>

              {/* Info Box */}
              <div className="bg-[#03051a] rounded-xl p-3 sm:p-4 mb-4 sm:mb-6">
                <p className="text-gray-500 text-xs sm:text-sm">
                  Unstaking will stop earning rewards on the withdrawn amount.
                </p>
              </div>

              {/* Unstake Button */}
              <button
                onClick={handleUnstake}
                disabled={!unstakeAmount || parseFloat(unstakeAmount) <= 0 || parseFloat(unstakeAmount) > stakedAmount || isProcessing}
                className={`w-full py-3 sm:py-4 rounded-xl font-bold text-sm sm:text-base transition-all flex items-center justify-center gap-2 active:scale-[0.98] ${
                  unstakeAmount && parseFloat(unstakeAmount) > 0 && parseFloat(unstakeAmount) <= stakedAmount && !isProcessing
                    ? "bg-orange-500 hover:bg-orange-400 text-[#050822] shadow-lg shadow-orange-500/25"
                    : "bg-[#2a3166] text-gray-500 cursor-not-allowed"
                }`}
              >
                {isProcessing ? (
                  <>
                    <svg className="animate-spin w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Unstaking...
                  </>
                ) : (
                  "Unstake $GENERATE"
                )}
              </button>
            </>
          ) : (
            <>
              {/* Rewards Balance */}
              <div className="bg-[#03051a] rounded-xl p-4 sm:p-6 mb-4 sm:mb-6 text-center">
                <p className="text-gray-500 text-xs sm:text-sm mb-1 sm:mb-2">Available Rewards</p>
                <p className="text-2xl sm:text-3xl font-bold text-orange-500">
                  {pendingRewards.toLocaleString(undefined, { maximumFractionDigits: 4 })} $GENERATE
                </p>
              </div>

              {/* Info Box */}
              <div className="bg-[#03051a] rounded-xl p-3 sm:p-4 mb-4 sm:mb-6">
                <p className="text-gray-500 text-xs sm:text-sm">
                  Rewards are calculated based on 5% APY and added to your wallet when claimed.
                </p>
              </div>

              {/* Claim Button */}
              <button
                onClick={handleClaimRewards}
                disabled={pendingRewards <= 0 || isProcessing}
                className={`w-full py-3 sm:py-4 rounded-xl font-bold text-sm sm:text-base transition-all flex items-center justify-center gap-2 active:scale-[0.98] ${
                  pendingRewards > 0 && !isProcessing
                    ? "bg-orange-500 hover:bg-orange-400 text-[#050822] shadow-lg shadow-orange-500/25"
                    : "bg-[#2a3166] text-gray-500 cursor-not-allowed"
                }`}
              >
                {isProcessing ? (
                  <>
                    <svg className="animate-spin w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Claiming...
                  </>
                ) : (
                  "Claim Rewards"
                )}
              </button>
            </>
          )}
        </div>

        {/* Safe area padding for mobile */}
        <div className="h-4 sm:hidden" />
      </div>
    </div>
  );
}
