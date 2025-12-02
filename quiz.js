 const questions = [
            {
                question: 'What is the capital of France?',
                option: ['Berlin', 'Madrid', 'Paris', 'Lisbon'],
                answer: 2 
            },
            {
                question: 'Which planet is known as the Red Planet?',
                option: ['Earth', 'Mars', 'Jupiter', 'Saturn'],
                answer: 1
            },
            {
                question: 'What is the largest ocean on Earth?',
                option: ['Atlantic Ocean', 'Indian Ocean', 'Arctice Ocean', 'Pacific Ocean'],
                answer: 3
            },
             {
                question: 'Who wrote "Romeo and Juliet"?',
                option: ['Charless Dickens', 'William Shakespeare', 'Mark Twain', 'Jane Austen'],
                answer: 1
            },
            {
                question: 'What is the chemical symbol for water?',
                option: ['O2', 'H2O', 'CO2', 'NaCL'],
                answer: 1
            },
            {
                question: 'What is the largest mammal in the world?',
                option: ['Elephant', 'Blue Whale', 'Giraffe', 'Great White Shark'],
                answer: 1
            },
            {
                question: 'Which country is known as the Land of the Rising Sun?',
                option: ['China', 'Japan', 'Thailand', 'South Korea'],
                answer: 1
            },
            {
                question: 'What is the hardest natural substance on Earth?',
                option: ['Gold', 'Iron', 'Diamond', 'Silver'],
                answer: 2
            },
            {
                question: 'Who painted the Mona Lisa?',
                option: ['Vincent van Gogh', 'Pablo Picasso', 'Leonardo da Vinci', 'Claude Monet'],
                answer: 2
            },
            {
                question: 'What is the smallest prime number?',
                option: ['0', '1', '2', '3'],
                answer: 2
            },
            {
                question: 'Which gas do plants absorb from the atmosphere?',
                option: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'],
                answer: 2
            },
            {
                question: 'What is the main ingredient in traditional Japanses miso soup?',
                option: ['Tofu', 'Seaweed', 'Miso Paste', 'Rice'],
                answer: 2
            },
            {
                question: 'Who is known as the Father of Computers?',
                option: ['Alan Turing', 'Charless Babbage', 'John van Neumann', 'Steve Jobs'],
                answer: 1
            },
            {
                question: 'What is the currency of Japan?',
                option: ['Yen', 'Wan', 'Dollar', 'Eura'],
                answer: 1
            },

        ];

        let currentQuestionIndex = 0;
        let score = 0;

        const questionEl = document.getElementById('question');
        const optionButtons = document.getElementsByClassName('option-btn');
        const nextBtn = document.getElementById('next-btn');
        const scoreBox = document.getElementById('score-box');

        let answered = false;

        function loadQuestion() {
            answered = false;
            const currentQuestion = questions[currentQuestionIndex];

            questionEl.textContent = currentQuestion.question;

            for (let i = 0; i < optionButtons.length; i++) {
                optionButtons[i].textContent = currentQuestion.option[i];
                optionButtons[i].classList.remove("correct", "wrong");
                optionButtons[i].disabled = false;
                optionButtons[i].onclick = () => checkAnswer(i);
            }

            scoreBox.textContent = "";
        }

        function checkAnswer(selectedIndex) {
            if (answered) return;
            answered = true;

            const correctIndex = questions[currentQuestionIndex].answer;

            if (selectedIndex === correctIndex) {
                optionButtons[selectedIndex].classList.add("correct");
                score++;
            } else {
                optionButtons[selectedIndex].classList.add("wrong");
                optionButtons[correctIndex].classList.add("correct");
            }

            for (let btn of optionButtons) {
                btn.disabled = true;
            }
        }

        nextBtn.addEventListener('click', () => {
            currentQuestionIndex++;

            if (currentQuestionIndex < questions.length) {
                loadQuestion();
            } else {
                showFinalScore();
            }
        });

        function showFinalScore() {
            document.getElementById('question').textContent = "🎉 Quiz Completed!";
            document.getElementById('option').style.display = "none";
            document.getElementById('next-btn').style.display = "none";

            scoreBox.innerHTML = `🏆 Your Score: ${score} / ${questions.length}`;
        }

        loadQuestion();