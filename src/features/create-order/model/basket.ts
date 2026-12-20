export type BasketAction =
  { type: 'set'; id: number; quantity: number } | { type: 'remove'; id: number }

export function basketReducer(state: Record<number, number>, action: BasketAction) {
  const next = { ...state }
  if (action.type === 'remove') {
    delete next[action.id]
  } else {
    const quantity = Math.max(
      0,
      Math.min(999, Number.isFinite(action.quantity) ? Math.trunc(action.quantity) : 0),
    )
    if (quantity === 0) delete next[action.id]
    else next[action.id] = quantity
  }
  return next
}
