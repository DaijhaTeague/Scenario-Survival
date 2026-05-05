function ChoiceButton({ choice, onChoose }) {
  return (
    <button onClick={() => onChoose(choice)}>
      {choice.text}
    </button>
  );
}

export default ChoiceButton;