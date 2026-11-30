const ChoiceOption = ({ questionId, option }) => {
  const id = `q${questionId}-${option.value}`;

  return (
    <div className="choice">
      <input type="radio" id={id} name={`q${questionId}`} value={option.value} />
      <label htmlFor={id}>{option.label}</label>
    </div>
  );
};

export default ChoiceOption;
