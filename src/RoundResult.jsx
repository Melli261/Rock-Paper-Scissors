export default function RoundResult({ player, cpu, result }) {
  let message;
  if (result === "win") message = "You win! 🎉";
  else if (result === "lose") message = "You lost 😬";
  else if (result === "draw") message = "It's a draw 😐";
  else message = "Make a move!";

  return (
    <div className={`round-result ${result || ""}`}>
      <div>Player: {player || "—"}</div>
      <div>CPU: {cpu || "—"}</div>
      <strong>{message}</strong>
    </div>
  );
}
