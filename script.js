import { questions } from "./data.js"

const AnswerContainer = document.getElementById("Answer-el")
const NextQuestionButton = document.getElementById("next-question-el")
const Question = document.getElementById("photo-el")
const Correct = document.getElementById("correct-el")
const Wrong = document.getElementById("wrong-el")
const Score = document.getElementById("score-el")

let currentQuestion = 0
let score = 0

function renderQuestion() {

    const q = questions[currentQuestion]

    Question.src = q.image

    AnswerContainer.innerHTML = ""

    q.options.forEach((option, index) => {

        const button = document.createElement("button")
        button.textContent = option

        button.addEventListener("click", function () {

            if(index === q.correct){
                Correct.style.display = "block"
                Wrong.style.display = "none"
                score++
                Score.textContent = score
            }
            else{
                Wrong.style.display = "block"
                Correct.style.display = "none"
            }

        })

        AnswerContainer.appendChild(button)

    })

}

NextQuestionButton.addEventListener("click", function(){

    currentQuestion++

    if(currentQuestion >= questions.length){
        currentQuestion = 0
    }

    Correct.style.display = "none"
    Wrong.style.display = "none"

    renderQuestion()

})

renderQuestion()