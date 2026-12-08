export function Etat({ message }: { message: string }) {
  return (
    <p role="status" data-testid="etat">
      {message}
    </p>
  );
}
