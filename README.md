# 🎮 Quiz — Show do Milhão

O **Quiz — Show do Milhão** é uma aplicação interativa de perguntas e respostas desenvolvida para testar conhecimentos gerais de maneira dinâmica e divertida.

Inspirado em programas de televisão como *Show do Milhão* e *Quem Quer Ser um Milionário?*, o projeto apresenta 10 perguntas, cada uma com 6 alternativas. A cada resposta, o jogador recebe um feedback visual indicando se acertou ou errou e acompanha sua pontuação acumulada.

O principal objetivo do projeto foi praticar conceitos fundamentais de HTML, CSS e JavaScript, especialmente manipulação do DOM, eventos e controle de fluxo.

## ✨ Funcionalidades

- Tela inicial para iniciar o quiz.
- 10 perguntas de conhecimentos gerais.
- 6 alternativas por pergunta.
- Identificação visual de respostas corretas e incorretas.
- Feedback visual após cada resposta.
- Bloqueio das alternativas após a escolha.
- Pontuação acumulativa durante o jogo.
- Exibição do botão de finalização após a última pergunta.
- Reinicialização do quiz.

## 🔗 Acesso ao Projeto


Acesse a aplicação pelo link:

👉 [**Jogar Quiz — Show do Milhão**](https://quiz-kappa-neon.vercel.app/)


1. Clone este repositório:
   
   ```bash
   git clone https://github.com/marianaguedes-tech/quiz.git
   ```
   
2. Abra a pasta do projeto.
3. Execute o arquivo index.html no navegador.

## 🚀 Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript

## 🧠 Desenvolvimento e Aprendizados

A estrutura HTML e a lógica JavaScript foram desenvolvidas por mim. Para a construção do CSS, utilizei o ChatGPT como ferramenta de apoio, com orientações visuais inspiradas no *Show do Milhão* e em *Quem Quer Ser um Milionário?*.

### Principais desafios

Meu maior desafio foi trabalhar com o **controle de fluxo e tempo no JavaScript**, especialmente na utilização do `setTimeout`.

Foi necessário encontrar um equilíbrio entre aguardar o tempo suficiente para que o jogador visualizasse o feedback de acerto ou erro e avançar para a próxima pergunta sem prejudicar a experiência de uso.

Também precisei evitar disparos duplicados de eventos na mesma questão, garantindo que apenas uma alternativa pudesse ser selecionada.

### Refatoração do código

Inicialmente, desenvolvi a lógica repetindo o mesmo código para as 10 perguntas. Posteriormente, refatorei a implementação, concentrando a lógica em uma única função reutilizável.

Esse processo reduziu a repetição, facilitou a manutenção e me ajudou a compreender melhor a reutilização de código.

### Conceitos praticados

- Manipulação do DOM.
- Seleção de elementos com `querySelector` e `querySelectorAll`.
- Eventos com `addEventListener`.
- Estruturas condicionais (`if/else`).
- Repetição com `forEach`.
- Controle de tempo com `setTimeout`.
- Manipulação de classes com `classList`.
- Manipulação de atributos HTML.
- Atualização dinâmica de conteúdo com `textContent`.
- Refatoração e organização de código.

## 🚧 Status do Projeto

<p>   <img src="https://img.shields.io/badge/Status-Concluído-brightgreen?style=flat-square" alt="Projeto concluído"> </p>

Projeto concluído, com possibilidade de futuras melhorias e novas funcionalidades.

## 👩‍💻 Autora

**Mariana Guedes**

Desenvolvedora Full Stack Júnior em formação.

<p>
  <a href="https://github.com/marianaguedes-tech">
    <img src="https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white" alt="GitHub">
  </a>
  <a href="https://www.linkedin.com/in/mariana-guedes-/">
    <img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn">
  </a>
  <a href="mailto:mariana.guedes.dev@gmail.com">
    <img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="E-mail">
  </a>
</p>
