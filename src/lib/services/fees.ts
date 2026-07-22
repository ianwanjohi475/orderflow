/**
 * Fee calculation — behind an interface so billing models can change
 * without touching UI or seed code.
 */

export interface FeeInput {
  recoveredAmount: number;
  feePercent: number;
  plan: "success_fee" | "flat";
}

export interface FeeResult {
  feePercent: number;
  feeAmount: number;
}

export interface FeeCalculator {
  calculate(input: FeeInput): FeeResult;
}

/** Success-fee model: a percentage of every recovered amount. */
export class PercentFeeCalculator implements FeeCalculator {
  calculate(input: FeeInput): FeeResult {
    if (input.plan === "flat") {
      // Flat plans pay a monthly subscription; no per-recovery fee.
      return { feePercent: 0, feeAmount: 0 };
    }
    const feeAmount =
      Math.round(input.recoveredAmount * input.feePercent) / 100;
    return { feePercent: input.feePercent, feeAmount };
  }
}

export const feeCalculator: FeeCalculator = new PercentFeeCalculator();
