const TextAnswer = ({ questionId }) => {
  const id = `q${questionId}-text`;

  return (
    <div className="text-answer">
      <label htmlFor={id}>Tu respuesta</label>
      <textarea id={id} name={`q${questionId}`} rows="4" />
    </div>
  );
};

export default TextAnswer;
