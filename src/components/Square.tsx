type SquareProps = {
  value: "X" | "O" | null;
  onSquareClick: () => void;
  highlight: boolean;
};
export default function Square({
  value,
  onSquareClick,
  highlight,
}: SquareProps) {
  return (
    <button
      className={`square ${highlight ? "highlight" : ""}`}
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}
