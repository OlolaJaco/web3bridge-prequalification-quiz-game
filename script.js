// Main browser script for the Quiz Game
(async function(){
  const loading = document.getElementById('loading');
  const questionScreen = document.getElementById('question-screen');
  const endScreen = document.getElementById('end-screen');
  const questionText = document.getElementById('question-text');
  const choicesEl = document.getElementById('choices');
  const progressEl = document.getElementById('progress');
  const timerEl = document.getElementById('time-left');
  const feedbackEl = document.getElementById('feedback');
  const nextBtn = document.getElementById('next-btn');
  const finalScoreEl = document.getElementById('final-score');
  const restartBtn = document.getElementById('restart-btn');
  const saveScoreBtn = document.getElementById('save-score');
  const playerNameInput = document.getElementById('player-name');
  const leaderboardEl = document.getElementById('leaderboard');

  let questions = [];
  try{
    const resp = await fetch('questions.json');
    if(!resp.ok) throw new Error('Failed to load questions');
    questions = await resp.json();
    if(!Array.isArray(questions) || questions.length===0) throw new Error('No questions found');
  }catch(err){
    loading.textContent = 'Error loading questions. Please check questions.json and try again.';
    console.error(err);
    return;
  }

  loading.classList.add('hidden');
  questionScreen.classList.remove('hidden');

  const game = Quiz.createGame(questions);
  const QUESTION_TIME = 12; // seconds per question
  let timeLeft = QUESTION_TIME;
  let timerId = null;
  let lastSelected = null;

  function startTimer(){
    clearInterval(timerId);
    timeLeft = QUESTION_TIME;
    timerEl.textContent = timeLeft;
    timerId = setInterval(()=>{
      timeLeft--;
      timerEl.textContent = timeLeft;
      if(timeLeft<=0){
        clearInterval(timerId);
        handleTimeout();
      }
    },1000);
  }

  function stopTimer(){ clearInterval(timerId); }

  function renderQuestion(){
    const q = Quiz.getCurrentQuestion(game);
    if(!q){
      // finished
      showEndScreen();
      return;
    }
    progressEl.textContent = `Question ${game.index+1} / ${game.questions.length}`;
    questionText.textContent = q.question || 'Untitled question';
    choicesEl.innerHTML = '';
    feedbackEl.textContent = '';
    nextBtn.disabled = true;
    lastSelected = null;

    (q.choices || []).forEach((choice, idx)=>{
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.textContent = choice;
      btn.addEventListener('click', ()=>onChoiceSelected(idx, btn));
      choicesEl.appendChild(btn);
    });
    startTimer();
  }

  function onChoiceSelected(idx, btn){
    if(lastSelected) return; // already answered
    lastSelected = idx;
    stopTimer();
    const res = Quiz.checkAnswer(game, idx);
    const buttons = Array.from(choicesEl.children);
    buttons.forEach((b,i)=>{
      b.disabled = true;
      if(i === game.questions[game.index].answerIndex) b.classList.add('correct');
      if(i === idx && !res.correct) b.classList.add('incorrect');
    });
    feedbackEl.textContent = res.correct ? 'Correct!' : 'Incorrect.';
    nextBtn.disabled = false;
  }

  function handleTimeout(){
    feedbackEl.textContent = 'Time is up!';
    const correctIndex = game.questions[game.index].answerIndex;
    const buttons = Array.from(choicesEl.children);
    buttons.forEach((b,i)=>{
      b.disabled = true;
      if(i === correctIndex) b.classList.add('correct');
    });
    nextBtn.disabled = false;
  }

  nextBtn.addEventListener('click', ()=>{
    stopTimer();
    Quiz.nextQuestion(game);
    if(game.finished){
      showEndScreen();
    }else{
      renderQuestion();
    }
  });

  restartBtn.addEventListener('click', ()=>{
    Quiz.resetGame(game);
    endScreen.classList.add('hidden');
    questionScreen.classList.remove('hidden');
    renderQuestion();
  });

  saveScoreBtn.addEventListener('click', ()=>{
    const name = (playerNameInput.value || 'Anonymous').trim();
    const stored = JSON.parse(localStorage.getItem('quiz_leaderboard')||'[]');
    stored.push({name,score:game.score,total:game.questions.length,date:new Date().toISOString()});
    stored.sort((a,b)=>b.score - a.score);
    localStorage.setItem('quiz_leaderboard', JSON.stringify(stored.slice(0,10)));
    renderLeaderboard();
  });

  function showEndScreen(){
    questionScreen.classList.add('hidden');
    endScreen.classList.remove('hidden');
    finalScoreEl.textContent = `Your score: ${game.score} / ${game.questions.length}`;
    renderLeaderboard();
  }

  function renderLeaderboard(){
    const stored = JSON.parse(localStorage.getItem('quiz_leaderboard')||'[]');
    leaderboardEl.innerHTML = '';
    stored.forEach(item=>{
      const li = document.createElement('li');
      li.textContent = `${item.name} — ${item.score}/${item.total}`;
      leaderboardEl.appendChild(li);
    });
  }

  // run first render
  renderQuestion();
})();