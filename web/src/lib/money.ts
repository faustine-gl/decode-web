export function euro(cents: number) {
  const value = cents / 100
  const text = Number.isInteger(value) ? String(value) : value.toFixed(2).replace(".", ",")
  return `${text} €`
}

export function keptPriceCents(buyPriceCents: number, loanPriceCents: number) {
  return buyPriceCents - loanPriceCents
}
