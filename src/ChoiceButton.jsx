export default function ChoiceButton({value, onPick}) {
    let label;
    if (value === "rock") {
        label = "✊";
    } else if (value === "paper") {
        label = "✋";
    } else {
        label = "✌";
    }

    return (
        <>
            <button onClick={() => onPick(value)} aria-label={value}>
                {label}
            </button>
        </>
    )
}