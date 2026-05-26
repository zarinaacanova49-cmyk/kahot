let questions = [];
let currentQuestion = 0;
let score = 0;
let answered = false;
let timeLeft = 15;
let timerInterval;
let questionTime = 15;

function addQuestion(){
  let q = document.getElementById("qText").value;
  let a0 = document.getElementById("a0").value;
  let a1 = document.getElementById("a1").value;
  let a2 = document.getElementById("a2").value;
  let a3 = document.getElementById("a3").value;
  let correct = Number(document.getElementById("correct").value);
  let time = Number(document.getElementById("timeInput").value);

  if(q==="" || a0==="" || a1==="" || a2==="" || a3===""){
    alert("Баарын толтур!");
    return;
  }

  if(time <= 0){
    alert("Таймер 1 секунддан көп болушу керек!");
    return;
  }

  questions.push({
    question:q,
    answers:[a0,a1,a2,a3],
    correct:correct,
    time:time
  });

  document.getElementById("count").innerHTML =
  "Кошулган суроо: " + questions.length;

  document.getElementById("qText").value="";
  document.getElementById("a0").value="";
  document.getElementById("a1").value="";
  document.getElementById("a2").value="";
  document.getElementById("a3").value="";
}

function createLink(){
  if(questions.length === 0){
    alert("Алгач суроо кош!");
    return;
  }

  let data = encodeURIComponent(JSON.stringify(questions));
  let link = window.location.origin + window.location.pathname + "?quiz=" + data;

  document.getElementById("linkText").innerHTML = `
    <div class="linkBox">
      <b>Окуучуларга жөнөтө турган ссылка:</b><br>
      <input id="quizLink" value="${link}" readonly>
      <br>
      <button onclick="copyLink()">Ссылканы көчүрүү</button>
    </div>
  `;

  navigator.clipboard.writeText(link);
  alert("Ссылка даяр жана көчүрүлдү!");
}

function copyLink(){
  let linkInput = document.getElementById("quizLink");
  linkInput.select();
  linkInput.setSelectionRange(0, 99999);
  navigator.clipboard.writeText(linkInput.value);
  alert("Ссылка көчүрүлдү!");
}

function startQuiz(){
  if(questions.length === 0){
    alert("Алгач суроо кош!");
    return;
  }

  currentQuestion = 0;
  score = 0;

  document.getElementById("addBox").classList.add("hidden");
  document.getElementById("quizBox").classList.remove("hidden");

  loadQuestion();
}

function loadQuestion(){
  answered = false;
  document.getElementById("result").innerHTML = "";

  let q = questions[currentQuestion];

  questionTime = q.time || 15;

  document.getElementById("question").innerHTML = q.question;

  for(let i=0;i<4;i++){
    let btn = document.getElementById("btn"+i);
    btn.innerHTML = q.answers[i];
    btn.disabled = false;
    btn.style.opacity = "1";
  }

  startTimer();
}

function startTimer(){
  clearInterval(timerInterval);

  timeLeft = questionTime;
  document.getElementById("timer").innerHTML = timeLeft;

  timerInterval = setInterval(function(){
    timeLeft--;
    document.getElementById("timer").innerHTML = timeLeft;

    if(timeLeft <= 0){
      clearInterval(timerInterval);
      answered = true;

      document.getElementById("result").innerHTML = "Убакыт бүттү!";
      document.getElementById("result").style.color = "red";

      for(let i=0;i<4;i++){
        document.getElementById("btn"+i).disabled = true;
        document.getElementById("btn"+i).style.opacity = "0.6";
      }
    }
  },1000);
}

function checkAnswer(index){
  if(answered) return;

  answered = true;
  clearInterval(timerInterval);

  let q = questions[currentQuestion];

  if(index === q.correct){
    score++;
    document.getElementById("result").innerHTML = "Туура жооп!";
    document.getElementById("result").style.color = "green";
  }else{
    document.getElementById("result").innerHTML = "Ката жооп!";
    document.getElementById("result").style.color = "red";
  }

  document.getElementById("score").innerHTML = score;

  for(let i=0;i<4;i++){
    document.getElementById("btn"+i).disabled = true;
    document.getElementById("btn"+i).style.opacity = "0.6";
  }
}

function nextQuestion(){
  clearInterval(timerInterval);
  currentQuestion++;

  if(currentQuestion < questions.length){
    loadQuestion();
  }else{
    document.getElementById("quizBox").innerHTML = `
      <h2>Оюн аяктады!</h2>
      <p>Сенин упайың: <b>${score}</b> / ${questions.length}</p>
      <button onclick="location.reload()">Кайра баштоо</button>
    `;
  }
}

window.onload = function(){
  let params = new URLSearchParams(window.location.search);
  let quizData = params.get("quiz");

  if(quizData){
    questions = JSON.parse(decodeURIComponent(quizData));

    document.getElementById("addBox").classList.add("hidden");
    document.getElementById("quizBox").classList.remove("hidden");

    loadQuestion();
  }
}
