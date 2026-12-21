
// REFERÊNCIAS DOS ELEMENTOS
const startQuizButton = document.querySelector("#start-quiz");
const scoreboard = document.querySelector(".quiz__scoreboard");
const questionsContainer = document.querySelector(".quiz__questions");
const scoreValue = document.querySelector("#score");
const finishQuizButton = document.querySelector("#finish-quiz");

// REFERÊNCIAS DAS QUESTÕES
const questions = [
  document.querySelector("#question-1"),
  document.querySelector("#question-2"),
  document.querySelector("#question-3"),
  document.querySelector("#question-4"),
  document.querySelector("#question-5"),
  document.querySelector("#question-6"),
  document.querySelector("#question-7"),
  document.querySelector("#question-8"),
  document.querySelector("#question-9"),
  document.querySelector("#question-10")
];

// ESTADO INICIAL
let score = 0;

// INICIAR QUIZ
startQuizButton.addEventListener("click", () => {
  startQuizButton.classList.add("quiz__btn--hidden");

  scoreboard.classList.add("quiz__scoreboard--visible");
  questionsContainer.classList.add("quiz__questions--open");

  questions[0].classList.remove("quiz__question--hidden");
  questions[0].classList.add("quiz__question--active");
});

// LÓGICA DAS QUESTÕES
questions.forEach((question, index) => {
  const options = question.querySelectorAll(".quiz__option");

  options.forEach((option) => {
    option.addEventListener("click", () => {
      const isCorrect = option.hasAttribute("data-correct");

      // DESABILITA TODAS AS ALTERNATIVAS
      options.forEach((btn) => {
        btn.setAttribute("disabled", "true");
        btn.classList.add("quiz__option--disabled");
      });

      // VERIFICA A RESPOSTA
      if (isCorrect) {
        option.classList.add("quiz__option--correct");

        score = score + 1;
        scoreValue.textContent = `${score}/10`;
      } else {
        option.classList.add("quiz__option--wrong");
      }

      // AVANÇA PARA A PRÓXIMA QUESTÃO
      setTimeout(() => {
        question.classList.add("quiz__question--hidden");

        if (index < questions.length - 1) {
          questions[index + 1].classList.add("quiz__question");

          document.documentElement.style.setProperty("--quiz-step", "0");
        } else {
          // EXIBE O BOTÃO FINALIZAR
          finishQuizButton.classList.remove("quiz__btn--hidden");
        }
      }, 2000);
    });
  });
});

// FINALIZAR QUIZ
finishQuizButton.addEventListener("click", () => {
  window.location.reload();
});
