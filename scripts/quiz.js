// Referências individuais de cada questão e elementos principais do DOM
const startQuizButton = document.querySelector("#start-quiz");
const scoreboard = document.querySelector(".quiz__scoreboard");
const questions = document.querySelector(".quiz__questions");
const scoreValue = document.querySelector("#score");
const finishQuizButton = document.querySelector("#finish-quiz");

const question1 = document.querySelector("#question-1");
const question2 = document.querySelector("#question-2");
const question3 = document.querySelector("#question-3");
const question4 = document.querySelector("#question-4");
const question5 = document.querySelector("#question-5");
const question6 = document.querySelector("#question-6");
const question7 = document.querySelector("#question-7");
const question8 = document.querySelector("#question-8");
const question9 = document.querySelector("#question-9");
const question10 = document.querySelector("#question-10");

// Estado inicial
let score = 0;

// Ao clicar no botao
startQuizButton.addEventListener("click", () => {
  console.log("quiz iniciado");

  // Esconde o botao iniciar ao clicar nele
  startQuizButton.classList.add("quiz__btn--hidden");

  // Abre o trilho de perguntas
  scoreboard.classList.add("quiz__scoreboard--visible");
  questions.classList.add("quiz__questions--open");

  // Exibe a primeira questão
  question1.classList.remove("quiz__question--hidden");
  question1.classList.add("quiz__question--active");
});

// =========
// QUESTAO 1
const question1Options = question1.querySelectorAll(".quiz__option");

question1Options.forEach((option) => {
  option.addEventListener("click", () => {
    const isCorrect = option.hasAttribute("data-correct");
    console.log("questão 1 | marcou a certa?", isCorrect);

    // Desabilita todas as alternativas da questão 1
    question1Options.forEach((btn) => {
      btn.setAttribute("disabled", "true");
      btn.classList.add("quiz__option--disabled");
    });

    // Aplica o parecer visual apenas na alternativa escolhida
    if (isCorrect) {
      option.classList.add("quiz__option--correct");
      score = score + 1;
      scoreValue.textContent = `${score}/10`;
    } else {
      option.classList.add("quiz__option--wrong");
    }

    // Troca a questão após exibir o feedback
    setTimeout(() => {
      question1.classList.add("quiz__question--hidden");
      question2.classList.add("quiz__question");
      document.documentElement.style.setProperty("--quiz-step", "0");
    }, 2000);
  });
});

// =========
// QUESTAO 2
const question2Options = question2.querySelectorAll(".quiz__option");

question2Options.forEach((option) => {
  option.addEventListener("click", () => {
    const isCorrect = option.hasAttribute("data-correct");
    console.log("questão 2 | marcou a certa?", isCorrect);

    // Desabilita todas as alternativas da questão 1
    question2Options.forEach((btn) => {
      btn.setAttribute("disabled", "true");
      btn.classList.add("quiz__option--disabled");
    });

    // Aplica o parecer visual apenas na alternativa escolhida
    if (isCorrect) {
      option.classList.add("quiz__option--correct");
      score = score + 1;
      scoreValue.textContent = `${score}/10`;
    } else {
      option.classList.add("quiz__option--wrong");
    }

    // Troca a questão após exibir o feedback
    setTimeout(() => {
      question2.classList.add("quiz__question--hidden");
      question3.classList.add("quiz__question");
      document.documentElement.style.setProperty("--quiz-step", "0");
    }, 2000);
  });
});

// =========
// QUESTAO 3
const question3Options = question3.querySelectorAll(".quiz__option");

question3Options.forEach((option) => {
  option.addEventListener("click", () => {
    const isCorrect = option.hasAttribute("data-correct");
    console.log("questão 3 | marcou a certa?", isCorrect);

    // Desabilita todas as alternativas da questão 1
    question3Options.forEach((btn) => {
      btn.setAttribute("disabled", "true");
      btn.classList.add("quiz__option--disabled");
    });

    // Aplica o parecer visual apenas na alternativa escolhida
    if (isCorrect) {
      option.classList.add("quiz__option--correct");
      score = score + 1;
      scoreValue.textContent = `${score}/10`;
    } else {
      option.classList.add("quiz__option--wrong");
    }

    // Troca a questão após exibir o feedback
    setTimeout(() => {
      question3.classList.add("quiz__question--hidden");
      question4.classList.add("quiz__question");
      document.documentElement.style.setProperty("--quiz-step", "0");
    }, 2000);
  });
});

// =========
// QUESTAO 4
const question4Options = question4.querySelectorAll(".quiz__option");

question4Options.forEach((option) => {
  option.addEventListener("click", () => {
    const isCorrect = option.hasAttribute("data-correct");
    console.log("questão 4 | marcou a certa?", isCorrect);

    // Desabilita todas as alternativas da questão 1
    question4Options.forEach((btn) => {
      btn.setAttribute("disabled", "true");
      btn.classList.add("quiz__option--disabled");
    });

    // Aplica o parecer visual apenas na alternativa escolhida
    if (isCorrect) {
      option.classList.add("quiz__option--correct");
      score = score + 1;
      scoreValue.textContent = `${score}/10`;
    } else {
      option.classList.add("quiz__option--wrong");
    }

    // Troca a questão após exibir o feedback
    setTimeout(() => {
      question4.classList.add("quiz__question--hidden");
      question5.classList.add("quiz__question");
      document.documentElement.style.setProperty("--quiz-step", "0");
    }, 2000);
  });
});

// =========
// QUESTAO 5
const question5Options = question5.querySelectorAll(".quiz__option");

question5Options.forEach((option) => {
  option.addEventListener("click", () => {
    const isCorrect = option.hasAttribute("data-correct");
    console.log("questão 5 | marcou a certa?", isCorrect);

    // Desabilita todas as alternativas da questão 1
    question5Options.forEach((btn) => {
      btn.setAttribute("disabled", "true");
      btn.classList.add("quiz__option--disabled");
    });

    // Aplica o parecer visual apenas na alternativa escolhida
    if (isCorrect) {
      option.classList.add("quiz__option--correct");
      score = score + 1;
      scoreValue.textContent = `${score}/10`;
    } else {
      option.classList.add("quiz__option--wrong");
    }

    // Troca a questão após exibir o feedback
    setTimeout(() => {
      question5.classList.add("quiz__question--hidden");
      question6.classList.add("quiz__question");
      document.documentElement.style.setProperty("--quiz-step", "0");
    }, 2000);
  });
});

// =========
// QUESTAO 6
const question6Options = question6.querySelectorAll(".quiz__option");

question6Options.forEach((option) => {
  option.addEventListener("click", () => {
    const isCorrect = option.hasAttribute("data-correct");
    console.log("questão 6 | marcou a certa?", isCorrect);

    // Desabilita todas as alternativas da questão 1
    question6Options.forEach((btn) => {
      btn.setAttribute("disabled", "true");
      btn.classList.add("quiz__option--disabled");
    });

    // Aplica o parecer visual apenas na alternativa escolhida
    if (isCorrect) {
      option.classList.add("quiz__option--correct");
      score = score + 1;
      scoreValue.textContent = `${score}/10`;
    } else {
      option.classList.add("quiz__option--wrong");
    }

    // Troca a questão após exibir o feedback
    setTimeout(() => {
      question6.classList.add("quiz__question--hidden");
      question7.classList.add("quiz__question");
      document.documentElement.style.setProperty("--quiz-step", "0");
    }, 2000);
  });
});

// =========
// QUESTAO 7
const question7Options = question7.querySelectorAll(".quiz__option");

question7Options.forEach((option) => {
  option.addEventListener("click", () => {
    const isCorrect = option.hasAttribute("data-correct");
    console.log("questão 7 | marcou a certa?", isCorrect);

    // Desabilita todas as alternativas da questão 1
    question7Options.forEach((btn) => {
      btn.setAttribute("disabled", "true");
      btn.classList.add("quiz__option--disabled");
    });

    // Aplica o parecer visual apenas na alternativa escolhida
    if (isCorrect) {
      option.classList.add("quiz__option--correct");
      score = score + 1;
      scoreValue.textContent = `${score}/10`;
    } else {
      option.classList.add("quiz__option--wrong");
    }

    // Troca a questão após exibir o feedback
    setTimeout(() => {
      question7.classList.add("quiz__question--hidden");
      question8.classList.add("quiz__question");
      document.documentElement.style.setProperty("--quiz-step", "0");
    }, 2000);
  });
});

// =========
// QUESTAO 8
const question8Options = question8.querySelectorAll(".quiz__option");

question8Options.forEach((option) => {
  option.addEventListener("click", () => {
    const isCorrect = option.hasAttribute("data-correct");
    console.log("questão 8 | marcou a certa?", isCorrect);

    // Desabilita todas as alternativas da questão 1
    question8Options.forEach((btn) => {
      btn.setAttribute("disabled", "true");
      btn.classList.add("quiz__option--disabled");
    });

    // Aplica o parecer visual apenas na alternativa escolhida
    if (isCorrect) {
      option.classList.add("quiz__option--correct");
      score = score + 1;
      scoreValue.textContent = `${score}/10`;
    } else {
      option.classList.add("quiz__option--wrong");
    }

    // Troca a questão após exibir o feedback
    setTimeout(() => {
      question8.classList.add("quiz__question--hidden");
      question9.classList.add("quiz__question");
      document.documentElement.style.setProperty("--quiz-step", "0");
    }, 2000);
  });
});

// =========
// QUESTAO 9
const question9Options = question9.querySelectorAll(".quiz__option");

question9Options.forEach((option) => {
  option.addEventListener("click", () => {
    const isCorrect = option.hasAttribute("data-correct");
    console.log("questão 9 | marcou a certa?", isCorrect);

    // Desabilita todas as alternativas da questão 1
    question9Options.forEach((btn) => {
      btn.setAttribute("disabled", "true");
      btn.classList.add("quiz__option--disabled");
    });

    // Aplica o parecer visual apenas na alternativa escolhida
    if (isCorrect) {
      option.classList.add("quiz__option--correct");
      score = score + 1;
      scoreValue.textContent = `${score}/10`;
    } else {
      option.classList.add("quiz__option--wrong");
    }

    // Troca a questão após exibir o feedback
    setTimeout(() => {
      question9.classList.add("quiz__question--hidden");
      question10.classList.add("quiz__question");
      document.documentElement.style.setProperty("--quiz-step", "0");
    }, 2000);
  });
});

// =========
// QUESTAO 10
const question10Options = question10.querySelectorAll(".quiz__option");

question10Options.forEach((option) => {
  option.addEventListener("click", () => {
    const isCorrect = option.hasAttribute("data-correct");
    console.log("questão 10 | marcou a certa?", isCorrect);

    // Desabilita todas as alternativas da questão 1
    question10Options.forEach((btn) => {
      btn.setAttribute("disabled", "true");
      btn.classList.add("quiz__option--disabled");
    });

    // Aplica o parecer visual apenas na alternativa escolhida
    if (isCorrect) {
      option.classList.add("quiz__option--correct");
      score = score + 1;
      scoreValue.textContent = `${score}/10`;
    } else {
      option.classList.add("quiz__option--wrong");
    }

    // Exibe o botão finalizar
    setTimeout(() => {
      finishQuizButton.classList.remove("quiz__btn--hidden");
    }, 2000);
  });
});

// Aplica funçao ao botao finalizar quiz e volta a página inicial
finishQuizButton.addEventListener("click", () => {
  window.location.reload();
});
