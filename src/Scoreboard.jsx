export default function Scoreboard({score}) {
    return (
        <div className="scoreboard">
            <span>Player:  {score.player}</span>
            <span>CPU: {score.cpu}</span>
        </div>
    );
}