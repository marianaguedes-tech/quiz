// Habilitando funções
const startQuizButton = document.querySelector('#start-quiz');
const scoreboard = document.querySelector('.quiz__scoreboard');
const questions = document.querySelector('.quiz__questions')

// Ao clicar no botao
startQuizButton.addEventListener('click', () => {
    console.log('quiz iniciado');

    // Esconde o botao iniciar ao clicar nele
    startQuizButton.classList.add('quiz__btn--hidden');

    // Mostra o placar e o trilho de perguntas
    scoreboard.classList.add('quiz__scoreboard--visible');
    questions.classList.add('quiz__questions--open');
});