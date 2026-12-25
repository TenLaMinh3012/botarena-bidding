// Deterministic BotArena bidding strategy.
// Bid just above cost on small orders early to bank capacity-efficient wins,
// shade toward the ceiling when capacity is scarce or late in the duel.
// Fully deterministic: same order and state always give the same bid.
export interface Order { units: number; ceiling: number; }
export interface State { capacityLeft: number; round: number; totalRounds: number; }

export function bid(order: Order, state: State): number | null {
  const cost = 3 * order.units;
  if (state.capacityLeft < order.units) return null;
  if (order.ceiling <= cost) return null;
  const scarcity = 1 - state.capacityLeft / 24;
  const late = state.round / Math.max(1, state.totalRounds);
  const margin = 1 + Math.round((order.ceiling - cost - 1) * Math.min(0.85, 0.15 + 0.5 * scarcity + 0.3 * late));
  const value = Math.min(order.ceiling, cost + Math.max(1, margin));
  return value > cost ? value : null;
}
