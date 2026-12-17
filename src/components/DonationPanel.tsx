import React, { useState } from 'react';
import { CheckCircle2, Heart, Info } from 'lucide-react';

const PRESET_AMOUNTS = [10, 25, 50, 100];

interface DonationPanelProps {
  compact?: boolean;
}

export const DonationPanel: React.FC<DonationPanelProps> = ({ compact = false }) => {
  const [selectedPreset, setSelectedPreset] = useState<number | 'custom'>(25);
  const [customAmount, setCustomAmount] = useState<string>('75');
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('monthly');
  const [demoNotice, setDemoNotice] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const activeAmount =
    selectedPreset === 'custom' ? Number(customAmount) : selectedPreset;

  const handleDemoDonate = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (selectedPreset === 'custom' && (!Number.isFinite(activeAmount) || activeAmount <= 0)) {
      setErrorMsg('Please enter a positive illustrative amount for this demo.');
      setDemoNotice(null);
      return;
    }

    setDemoNotice(
      `Demo Notice: You selected a sample ${frequency} contribution of $${activeAmount.toLocaleString()}. No real payment has been processed, and no financial or personal data is collected.`
    );
  };

  return (
    <form
      onSubmit={handleDemoDonate}
      className={`rounded-2xl bg-white border border-slate-200 ${
        compact ? 'p-6 sm:p-8' : 'p-6 sm:p-10'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#155CA6] mb-1">
            Interactive Donation Demo
          </p>
          <h3 className="font-display text-2xl font-bold text-[#0B2A4A]">
            Support Community Programs
          </h3>
        </div>

        {/* Frequency toggle */}
        <div
          className="inline-flex p-1 rounded-lg bg-slate-100 border border-slate-200"
          role="group"
          aria-label="Sample contribution frequency"
        >
          <button
            type="button"
            onClick={() => {
              setFrequency('one-time');
              setDemoNotice(null);
            }}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              frequency === 'one-time'
                ? 'bg-white text-[#0B2A4A] shadow-xs'
                : 'text-slate-600 hover:text-[#0B2A4A]'
            }`}
          >
            One-Time
          </button>
          <button
            type="button"
            onClick={() => {
              setFrequency('monthly');
              setDemoNotice(null);
            }}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              frequency === 'monthly'
                ? 'bg-white text-[#0B2A4A] shadow-xs'
                : 'text-slate-600 hover:text-[#0B2A4A]'
            }`}
          >
            Monthly
          </button>
        </div>
      </div>

      {/* Amount buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-5">
        {PRESET_AMOUNTS.map((amount) => {
          const isSelected = selectedPreset === amount;
          return (
            <button
              key={amount}
              type="button"
              onClick={() => {
                setSelectedPreset(amount);
                setErrorMsg(null);
                setDemoNotice(null);
              }}
              aria-pressed={isSelected}
              className={`py-3 px-4 rounded-xl font-display font-bold text-base tabular-nums border transition-colors min-h-[48px] ${
                isSelected
                  ? 'bg-[#0B2A4A] text-white border-[#0B2A4A]'
                  : 'bg-slate-50 text-[#0B2A4A] border-slate-200 hover:border-[#155CA6]'
              }`}
            >
              ${amount}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => {
            setSelectedPreset('custom');
            setErrorMsg(null);
            setDemoNotice(null);
          }}
          aria-pressed={selectedPreset === 'custom'}
          className={`col-span-2 sm:col-span-1 py-3 px-3 rounded-xl font-display font-semibold text-sm border transition-colors min-h-[48px] whitespace-nowrap ${
            selectedPreset === 'custom'
              ? 'bg-[#0B2A4A] text-white border-[#0B2A4A]'
              : 'bg-slate-50 text-[#0B2A4A] border-slate-200 hover:border-[#155CA6]'
          }`}
        >
          Custom
        </button>
      </div>

      {/* Custom amount input */}
      {selectedPreset === 'custom' && (
        <div className="mb-5">
          <label
            htmlFor="custom-donation-input"
            className="block text-sm font-medium text-slate-700 mb-1.5"
          >
            Enter Illustrative Amount (USD)
          </label>
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute left-4 top-1/2 -translate-y-1/2 font-display font-bold text-slate-500"
            >
              $
            </span>
            <input
              id="custom-donation-input"
              type="number"
              min={1}
              step={1}
              value={customAmount}
              onChange={(e) => {
                setCustomAmount(e.target.value);
                setErrorMsg(null);
                setDemoNotice(null);
              }}
              className="w-full pl-8 pr-4 py-3 rounded-xl border border-slate-300 text-[#0B2A4A] font-display font-semibold tabular-nums focus:outline-none focus:border-[#155CA6] focus:ring-2 focus:ring-[#155CA6]/20"
              placeholder="Enter sample amount"
            />
          </div>
        </div>
      )}

      {/* Selected summary & visual-only disclaimer */}
      <div className="flex items-start gap-2.5 rounded-xl bg-[#F0F6FC] border border-[#155CA6]/15 p-3.5 mb-5 text-xs text-slate-700 leading-relaxed">
        <Info className="w-4 h-4 text-[#155CA6] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong>Visual Demonstration Only:</strong> This interface previews an NGO
          donation flow. No card details are requested, and no real payments or
          transactions occur.
        </p>
      </div>

      {errorMsg && (
        <p role="alert" className="text-sm font-medium text-red-700 mb-4">
          {errorMsg}
        </p>
      )}

      {demoNotice && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl bg-emerald-50 border border-emerald-200 p-4 mb-5 text-sm text-emerald-900"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{demoNotice}</p>
        </div>
      )}

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#F6C927] hover:bg-[#E5B411] text-[#0B2A4A] font-display font-bold text-base transition-colors min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2A4A]"
      >
        <Heart className="w-4 h-4 fill-current" aria-hidden="true" />
        <span>
          Donate {Number.isFinite(activeAmount) && activeAmount > 0 ? `$${activeAmount}` : ''}{' '}
          {frequency === 'monthly' ? 'Monthly' : 'Now'} (Demo)
        </span>
      </button>
    </form>
  );
};
