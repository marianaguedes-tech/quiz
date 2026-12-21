// Habilitando funções
const startQuizButton = document.querySelector('#start-quiz');
const scoreboard = document.querySelector('.quiz__scoreboard');
const questions = document.querySelector('.quiz__questions');

const question1 = document.querySelector('#question-1');
const question2 = document.querySelector('#question-2');
const question3 = document.querySelector('#question-3');
const question4 = document.querySelector('#question-4');
const question5 = document.querySelector('#question-5');
const question6 = document.querySelector('#question-6');
const question7 = document.querySelector('#question-7');
const question8 = document.querySelector('#question-8');
const question9 = document.querySelector('#question-9');
const question10 = document.querySelector('#question-10');

const finishQuizButton = document.querySelector('finish-quiz');

// Ao clicar no botao
startQuizButton.addEventListener('click', () => {
    console.log('quiz iniciado');

    // Esconde o botao iniciar ao clicar nele
    startQuizButton.classList.add('quiz__btn--hidden');

    // Mostra o placar e o trilho de perguntas
    scoreboard.classList.add('quiz__scoreboard--visible');
    questions.classList.add('quiz__questions--open');

    question1.classList.remove('quiz__question--hidden');
    question1.classList.add('quiz__question--active');
});


question1.addEventListener('click', (event) => {
    event.preventDefault();
    console.log ('questão 1 enviada');
    
    question1.querySelectorAll ('.quiz__option').forEach(answer => {
    answer.setAttribute('disabled', true);
}); 

    // Troca da questão 1 para a questão 2
    question1.classList.remove('quiz__question--active');
    question1.classList.add('quiz__question--hidden');

    question2.classList.remove('quiz__question--hidden');
    question2.classList.add('quiz__question--active');
})
