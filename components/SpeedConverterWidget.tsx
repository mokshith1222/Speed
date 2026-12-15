'use client';

import { useState, useCallback, useId } from 'react';
import {
  type ConversionUnit,
  UNITS,
  convert,
  formatConversion,
  formatFixed,
  getFormula,
  parseSpeedInput,
} from '@/lib/conversion-engine';

export default function SpeedConverterWidget({
  defaultFrom = 'kmh',
  defaultTo = 'mph',
  presets,
  defaultValue = '100',
}: {
  defaultFrom?: ConversionUnit;
  defaultTo?: ConversionUnit;
  presets?: number[];
  defaultValue?: string;
}) {
  const inputId = useId();
  const fromUnitId = useId();
  const toUnitId = useId();
  const errorId = useId();

  const [fromUnit, setFromUnit] = useState<ConversionUnit>(defaultFrom);
  const [toUnit, setToUnit] = useState<ConversionUnit>(defaultTo);
  const [inputValue, setInputValue] = useState(defaultValue);
  const [copied, setCopied] = useState(false);

  const parsed = parseSpeedInput(inputValue);
  const hasValidResult = parsed.valid && parsed.value !== null;
  const result = hasValidResult ? convert(parsed.value!, fromUnit, toUnit) : NaN;
  const formattedExact = hasValidResult ? formatConversion(result, 4) : '';
  const formattedRounded2 = hasValidResult ? formatFixed(result, 2) : '';
  const liveFormula = getFormula(fromUnit, toUnit);

  const handleSwap = useCallback(() => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
    if (hasValidResult && Number.isFinite(result)) {
      setInputValue(formatConversion(result, 4));
    }
    setCopied(false);
  }, [fromUnit, toUnit, hasValidResult, result]);

  const handleCopy = useCallback(async () => {
    if (!hasValidResult) return;
    try {
      await navigator.clipboard.writeText(formatConversion(result, 6));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard not available
    }
  }, [hasValidResult, result]);

  const handleClear = useCallback(() => {
    setInputValue('');
    setCopied(false);
  }, []);

  const unitOptions = Object.values(UNITS);
  const presetValues = presets ?? [10, 20, 30, 50, 100, 150];

  return (
    <div className="w-full max-w-lg mx-auto">
      <div
        className="rounded-2xl p-6 md:p-8"
        style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-primary)' }}
      >
        {/* From */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor={inputId}
              className="block text-xs font-semibold uppercase tracking-wider"
              style={{ color: 'var(--text-tertiary)' }}
            >
              From ({UNITS[fromUnit].label})
            </label>
            {inputValue.length > 0 && (
              <button
                type="button"
                onClick={handleClear}
                className="text-xs font-medium cursor-pointer hover:underline"
                style={{ color: 'var(--text-tertiary)' }}
              >
                Clear
              </button>
            )}
          </div>
          <div className="flex gap-3">
            <input
              id={inputId}
              type="text"
              inputMode="decimal"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                setCopied(false);
              }}
              placeholder="Enter speed (e.g. 32)"
              className="flex-1 min-w-0 px-4 py-3 rounded-xl text-lg font-semibold tabular-nums bg-transparent border focus:outline-none focus:ring-2"
              style={{
                borderColor: !parsed.valid && !parsed.isEmpty ? 'var(--status-error)' : 'var(--border-primary)',
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-geist-mono)',
              }}
              aria-invalid={!parsed.valid && !parsed.isEmpty}
              aria-describedby={!parsed.valid && !parsed.isEmpty ? errorId : undefined}
            />
            <select
              id={fromUnitId}
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value as ConversionUnit)}
              className="px-4 py-3 rounded-xl font-semibold text-sm border cursor-pointer bg-transparent focus:outline-none focus:ring-2"
              style={{
                borderColor: 'var(--border-primary)',
                color: 'var(--text-primary)',
              }}
              aria-label="From speed unit"
            >
              {unitOptions.map((u) => (
                <option key={u.id} value={u.id} style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          {!parsed.valid && !parsed.isEmpty && parsed.error && (
            <p
              id={errorId}
              role="alert"
              className="text-xs font-medium mt-2"
              style={{ color: 'var(--status-error)' }}
            >
              {parsed.error}
            </p>
          )}
        </div>

        {/* Quick presets */}
        <div className="mb-4">
          <p className="text-xs font-medium mb-2" style={{ color: 'var(--text-tertiary)' }}>
            Quick values ({UNITS[fromUnit].label}):
          </p>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Quick speed presets">
            {presetValues.map((val) => {
              const isSelected = hasValidResult && parsed.value === val;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => {
                    setInputValue(String(val));
                    setCopied(false);
                  }}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium tabular-nums transition-colors cursor-pointer border"
                  style={{
                    backgroundColor: isSelected ? 'var(--brand-primary)' : 'var(--bg-tertiary)',
                    borderColor: isSelected ? 'var(--brand-primary)' : 'var(--border-primary)',
                    color: isSelected ? '#000' : 'var(--text-secondary)',
                    fontFamily: 'var(--font-geist-mono)',
                  }}
                >
                  {val}
                </button>
              );
            })}
          </div>
        </div>

        {/* Swap button */}
        <div className="flex justify-center my-3">
          <button
            type="button"
            onClick={handleSwap}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer"
            style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}
            aria-label="Swap speed units"
            title="Swap units"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4" />
            </svg>
            <span>Swap</span>
          </button>
        </div>

        {/* To */}
        <div className="mb-5">
          <label
            htmlFor={toUnitId}
            className="block text-xs font-semibold mb-2 uppercase tracking-wider"
            style={{ color: 'var(--text-tertiary)' }}
          >
            To ({UNITS[toUnit].label})
          </label>
          <div className="flex gap-3">
            <div
              className="flex-1 min-w-0 px-4 py-3 rounded-xl border min-h-[52px] flex flex-col justify-center"
              style={{
                borderColor: 'var(--border-primary)',
                backgroundColor: 'rgba(0,212,170,0.06)',
              }}
              aria-live="polite"
            >
              {hasValidResult ? (
                <>
                  <span
                    className="text-lg font-semibold tabular-nums break-all"
                    style={{
                      color: 'var(--brand-text)',
                      fontFamily: 'var(--font-geist-mono)',
                    }}
                  >
                    {formattedExact}
                  </span>
                  {formattedRounded2 !== formattedExact && (
                    <span className="text-xs mt-0.5 tabular-nums" style={{ color: 'var(--text-tertiary)' }}>
                      Rounded (2 dec): {formattedRounded2} {UNITS[toUnit].label}
                    </span>
                  )}
                </>
              ) : parsed.isEmpty ? (
                <span className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                  Enter a speed value above
                </span>
              ) : (
                <span className="text-sm" style={{ color: 'var(--status-error)' }}>
                  Invalid speed input
                </span>
              )}
            </div>
            <select
              id={toUnitId}
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value as ConversionUnit)}
              className="px-4 py-3 rounded-xl font-semibold text-sm border cursor-pointer bg-transparent focus:outline-none focus:ring-2"
              style={{
                borderColor: 'var(--border-primary)',
                color: 'var(--text-primary)',
              }}
              aria-label="To speed unit"
            >
              {unitOptions.map((u) => (
                <option key={u.id} value={u.id} style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Live Formula */}
        <div
          className="mb-4 px-3 py-2 rounded-lg text-xs font-mono text-center"
          style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}
        >
          Formula: {liveFormula}
        </div>

        {/* Copy button */}
        <button
          type="button"
          onClick={handleCopy}
          disabled={!hasValidResult}
          className="w-full py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            backgroundColor: copied ? 'rgba(16,185,129,0.14)' : 'var(--bg-tertiary)',
            color: copied ? 'var(--status-success)' : 'var(--text-secondary)',
          }}
        >
          {copied ? '✓ Copied Exact Value!' : 'Copy Result'}
        </button>
      </div>
    </div>
  );
}
