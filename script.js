const quiz = [

{
    question:"Việt Nam có bao nhiêu tỉnh thành?",
    answers:["63","64","65","66"],
    correct:0
},

{
    question:"1 + 1 bằng bao nhiêu?",
    answers:["1","2","3","4"],
    correct:1
},

{
    question:"HTML dùng để làm gì?",
    answers:["Thiết kế web","Tạo khung web","Hack","Game"],
    correct:1
},

{
    question:"CSS dùng để?",
    answers:["Làm đẹp web","Tính toán","Lưu dữ liệu","Hack"],
    correct:0
},

{
    question:"JavaScript dùng để?",
    answers:["Logic web","Nấu ăn","Photoshop","Word"],
    correct:0
}

];

let current = 0;
let score = 0;
let answered = [];

function loadQuestion(){

    document.getElementById("question").innerHTML =
    quiz[current].question;

    document.getElementById("current-question").innerHTML =
    current + 1;

    let answersHTML = "";

    quiz[current].answers.forEach((ans,index)=>{

        answersHTML += `
        <button class="answer-btn"
        onclick="checkAnswer(${index},this)">
        ${ans}
        </button>
        `;

    });

    document.getElementById("answers").innerHTML =
    answersHTML;

    let percent =
    ((current+1)/quiz.length)*100;

    document.getElementById("progress").style.width =
    percent + "%";

}

function checkAnswer(index,button){

    let correct =
    quiz[current].correct;

    let buttons =
    document.querySelectorAll(".answer-btn");

    buttons.forEach(btn=>{
        btn.disabled = true;
    });

    if(index == correct){

        button.classList.add("correct");

        score++;

        document.getElementById("score").innerHTML =
        score;

    }else{

        button.classList.add("wrong");

        buttons[correct].classList.add("correct");
    }

    answered[current] = true;

}

function nextQuestion(){

    if(current < quiz.length - 1){

        current++;

        loadQuestion();

    }else{

        alert("Hoàn thành quiz!");
    }

}

function openPopup(){

    document.getElementById("popup").style.display =
    "block";

    document.getElementById("done-count").innerHTML =
    answered.filter(x=>x).length;

    let html = "";

    for(let i=0;i<quiz.length;i++){

        html += `
        <div class="question-box
        ${answered[i] ? 'done' : ''}">
        ${i+1}
        </div>
        `;
    }

    document.getElementById("question-list").innerHTML =
    html;

}

function closePopup(){

    document.getElementById("popup").style.display =
    "none";

}

let time = 60;

setInterval(()=>{

    if(time > 0){

        time--;

        document.getElementById("time").innerHTML =
        time;

    }

},1000);

loadQuestion();