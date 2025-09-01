    const quizData = [
      {
        type: 'mcq',
        question: "What does HTML stand for?",
        options: [
          "Hyper Trainer Marking Language",
          "Hyper Text Markup Language",
          "Hyper Text Marketing Language",
          "Hyper Text Markup Leveler"
        ],
        answer: "Hyper Text Markup Language"
      },
      {
        type: 'mcq',
        question: "Which CSS property is used to change text color?",
        options: [
          "text-color",
          "font-color",
          "color",
          "text-style"
        ],
        answer: "color"
      },
      {
        type: 'fill_blank',
        question: "Fill in the blank: The tag used to create a link in HTML is __.",
        answer: "a"
      },
      {
        type: 'mcq',
        question: "Which of the following is used to add JavaScript to a web page?",
        options: [
          "<js>",
          "<javascript>",
          "<script>",
          "<code>"
        ],
        answer: "<script>"
      }
    ];

    let currentQuestionIndex = 0;
    let score = 0;

    const questionEl = document.getElementById('question');
    const optionsEl = document.getElementById('options');
    const submitBtn = document.getElementById('submit-button');
    const resultEl = document.getElementById('result');

    function nextQuestion() {
      const currentQuestion = quizData[currentQuestionIndex];
      questionEl.textContent = currentQuestion.question;
      optionsEl.innerHTML = '';
      resultEl.textContent = '';
      submitBtn.disabled = true;
      submitBtn.textContent = "Submit";

      if (currentQuestion.type === 'mcq') {
        currentQuestion.options.forEach(option => {
          const label = document.createElement('label');
          label.classList.add('option');

          const radio = document.createElement('input');
          radio.type = 'radio';
          radio.name = 'answer';
          radio.value = option;

          radio.addEventListener('change', () => {
            submitBtn.disabled = false;
          });

          label.appendChild(radio);
          label.appendChild(document.createTextNode(' ' + option));
          optionsEl.appendChild(label);
        });

      } else if (currentQuestion.type === 'fill_blank') {
        const input = document.createElement('input');
        input.type = 'text';
        input.id = 'fill-answer';
        input.placeholder = 'Enter your answer here...';
        optionsEl.appendChild(input);

        input.addEventListener('input', () => {
          submitBtn.disabled = input.value.trim() === '';
        });
      }
    }

    function checkAnswer() {
      const currentQuestion = quizData[currentQuestionIndex];
      let userAnswer = '';

      if (currentQuestion.type === 'mcq') {
        const selectedOption = document.querySelector('input[name="answer"]:checked');
        if (selectedOption) {
          userAnswer = selectedOption.value;
        }
      } else if (currentQuestion.type === 'fill_blank') {
        const input = document.getElementById('fill-answer');
        userAnswer = input.value.trim();
      }

      if (userAnswer.toLowerCase() === currentQuestion.answer.toLowerCase()) {
        score++;
        resultEl.textContent = 'Correct!';
        resultEl.style.color = 'green';
      } else {
        resultEl.textContent = `Wrong! Correct answer: ${currentQuestion.answer}`;
        resultEl.style.color = 'red';
      }
    }

    function finalScore() {
  questionEl.textContent = 'Quiz Completed!';
  optionsEl.innerHTML = '';
  resultEl.textContent = `Your final score is ${score} out of ${quizData.length}`;
  resultEl.style.color = 'black';
  submitBtn.textContent = 'Restart Quiz';
  submitBtn.disabled = false;
    }

    submitBtn.addEventListener('click', () => {
      if (submitBtn.textContent === 'Restart Quiz') {
        currentQuestionIndex = 0;
        score = 0;
        nextQuestion();
        return;
      }

      checkAnswer();
      submitBtn.disabled = true;

      currentQuestionIndex++;
      if (currentQuestionIndex < quizData.length) {
        setTimeout(() => {
          nextQuestion();
        }, 1500);
      } else {
        setTimeout(() => {
          finalScore();
        }, 1500);
      }
    });

    nextQuestion();