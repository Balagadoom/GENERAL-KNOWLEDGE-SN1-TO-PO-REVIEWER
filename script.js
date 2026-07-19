// ======================================
// GENERAL KNOWLEDGE SN1 TO PO
// SCRIPT.JS - PART 1
// ======================================

// Quiz Variables

let quiz = [];
let currentQuestion = 0;
let userAnswers = [];
let mistakes = [];

// HTML Elements

const question = document.getElementById("question");
const progress = document.getElementById("progress");

const buttons = document.querySelectorAll(".choiceBtn");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const submitBtn = document.getElementById("submitBtn");

const result = document.getElementById("result");

const score = document.getElementById("score");
const percentage = document.getElementById("percentage");

const reviewBtn = document.getElementById("reviewBtn");
const restartBtn = document.getElementById("restartBtn");


// ======================================
// SHUFFLE FUNCTION
// ======================================

function shuffle(array){

    let arr = [...array];

    for(let i = arr.length-1; i>0; i--){

        let j = Math.floor(Math.random()*(i+1));

        [arr[i],arr[j]]=[arr[j],arr[i]];

    }

    return arr;

}


// ======================================
// START QUIZ
// ======================================

function startQuiz(){

    quiz = shuffle(questions).map(q=>{

        let choices = q.choices.map((choice,index)=>({

            text:choice,

            correct:index===q.answer

        }));

        choices = shuffle(choices);

        return{

            id:q.id,

            question:q.question,

            choices:choices.map(c=>c.text),

            answer:choices.findIndex(c=>c.correct)

        };

    });

    currentQuestion = 0;

    userAnswers = new Array(quiz.length).fill(null);

    mistakes = [];

    showQuestion();

}


// ======================================
// DISPLAY QUESTION
// ======================================

function showQuestion(){

    let q = quiz[currentQuestion];

    progress.innerHTML =
    "Question "
    +(currentQuestion+1)
    +" of "
    +quiz.length;

    question.innerHTML = q.question;

    buttons.forEach((btn,index)=>{

        btn.innerHTML =
        String.fromCharCode(65+index)
        +". "
        +q.choices[index];

        btn.classList.remove("selected");

        if(userAnswers[currentQuestion]===index){

            btn.classList.add("selected");

        }

    });

}


// ======================================
// SELECT ANSWER
// ======================================

buttons.forEach((btn,index)=>{

    btn.onclick=function(){

        userAnswers[currentQuestion]=index;

        showQuestion();

    };

});


// ======================================
// NEXT BUTTON
// ======================================

nextBtn.onclick=function(){

    if(currentQuestion<quiz.length-1){

        currentQuestion++;

        showQuestion();

    }

};


// ======================================
// PREVIOUS BUTTON
// ======================================

prevBtn.onclick=function(){

    if(currentQuestion>0){

        currentQuestion--;

        showQuestion();

    }

};


// ======================================
// PART 1 ENDS HERE
// CONTINUE WITH PART 2
// ======================================
// ======================================
// SUBMIT EXAM
// PART 2
// ======================================

submitBtn.onclick=function(){

    let unanswered=0;
    let correct=0;

    mistakes=[];

    for(let i=0;i<quiz.length;i++){

        if(userAnswers[i]==null){

            unanswered++;

        }

    }

    if(unanswered>0){

        let proceed=confirm(
        "You still have "
        +unanswered+
        " unanswered question(s).\n\nSubmit anyway?");

        if(!proceed){

            return;

        }

    }

    for(let i=0;i<quiz.length;i++){

        if(userAnswers[i]===quiz[i].answer){

            correct++;

        }

        else{

            mistakes.push({

                number:i+1,

                question:quiz[i].question,

                yourAnswer:
                userAnswers[i]==null
                ?"No Answer"
                :quiz[i].choices[userAnswers[i]],

                correctAnswer:
                quiz[i].choices[quiz[i].answer]

            });

        }

    }

    let percent=((correct/quiz.length)*100).toFixed(2);

    document.querySelector(".card").style.display="none";

    document.querySelector(".buttons").style.display="none";

    document.getElementById("submitArea").style.display="none";

    result.style.display="block";

    score.innerHTML=correct+" / "+quiz.length;

    percentage.innerHTML=percent+" %";

};


// ======================================
// REVIEW BUTTON
// ======================================

reviewBtn.onclick=function(){

    let html="";

    html+="<h2>Review Mistakes</h2>";

    html+="<br>";

    if(mistakes.length===0){

        html+="<h1>🎉 PERFECT SCORE!</h1>";

    }

    else{

        mistakes.forEach((m,index)=>{

            html+=`

            <div style="margin-bottom:35px;">

            <h3>Question ${m.number}</h3>

            <p>

            <b>${m.question}</b>

            </p>

            <br>

            <p style="color:#ff4444;">

            ❌ Your Answer:

            ${m.yourAnswer}

            </p>

            <br>

            <p style="color:#00d084;">

            ✅ Correct Answer:

            ${m.correctAnswer}

            </p>

            <hr>

            </div>

            `;

        });

    }

    html+=`

    <button
    id="restartAgain"
    style="
    width:100%;
    padding:18px;
    font-size:20px;
    border:none;
    border-radius:8px;
    background:#00d084;
    cursor:pointer;
    ">

    Try Again

    </button>

    `;

    result.innerHTML=html;

    document
    .getElementById("restartAgain")
    .onclick=function(){

        location.reload();

    };

};


// ======================================
// RESTART BUTTON
// ======================================

restartBtn.onclick=function(){

    location.reload();

};


// ======================================
// START THE QUIZ
// ======================================

startQuiz();