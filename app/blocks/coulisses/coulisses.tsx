export function CoulissesSlot({ actif }: { actif: boolean }) {
  if (!actif) return null;
  return <div data-testid="coulisses" hidden />;
}
