import formatProgress from "../utils/formatProgress";

const QuestionCard = ({ question, number, total, children }) => {
  const progressId = `q${question.id}-progress`;

  return (
    <fieldset className="question-card" aria-describedby={progressId}>
      <legend>{question.text}</legend>
      <p id={progressId} className="progress">
        {formatProgress(number, total)}
      </p>
      {children}
    </fieldset>
  );
};

export default QuestionCard;
