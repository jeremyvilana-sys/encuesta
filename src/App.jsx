import questions from "./data/questions";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Panel from "./components/Panel";
import RegisterForm from "./components/RegisterForm";
import QuestionCard from "./components/QuestionCard";
import ChoiceOption from "./components/ChoiceOption";
import TextAnswer from "./components/TextAnswer";
import AdminQuestionForm from "./components/AdminQuestionForm";

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Panel id="register" title="Registro">
          <RegisterForm />
        </Panel>

        <Panel id="survey" title="Preguntas">
          <QuestionCard question={questions[0]} number={1} total={questions.length}>
            <ChoiceOption questionId={questions[0].id} option={questions[0].options[0]} />
            <ChoiceOption questionId={questions[0].id} option={questions[0].options[1]} />
            <ChoiceOption questionId={questions[0].id} option={questions[0].options[2]} />
          </QuestionCard>

          <QuestionCard question={questions[1]} number={2} total={questions.length}>
            <ChoiceOption questionId={questions[1].id} option={questions[1].options[0]} />
            <ChoiceOption questionId={questions[1].id} option={questions[1].options[1]} />
            <ChoiceOption questionId={questions[1].id} option={questions[1].options[2]} />
          </QuestionCard>

          <QuestionCard question={questions[2]} number={3} total={questions.length}>
            <TextAnswer questionId={questions[2].id} />
          </QuestionCard>
        </Panel>

        <Panel id="admin" title="Administración">
          <AdminQuestionForm />
        </Panel>
      </main>
      <Footer />
    </>
  );
};

export default App;
