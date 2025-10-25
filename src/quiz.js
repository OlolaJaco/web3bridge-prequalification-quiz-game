(function(){
  // Quiz engine usable in Node (CommonJS) and in browser (window.Quiz)
  function createGame(questions){
    if(!Array.isArray(questions)) questions = [];
    return {
      questions:questions.slice(),
      index:0,
      score:0,
      startedAt:Date.now(),
      finished:false
    };
  }

  function getCurrentQuestion(game){
    if(!game || !Array.isArray(game.questions)) return null;
    return game.questions[game.index] || null;
  }

  function checkAnswer(game, selectedIndex){
    const q = getCurrentQuestion(game);
    if(!q) return {ok:false, reason:'no-question'};
    const correct = Number(selectedIndex) === Number(q.answerIndex);
    if(correct) game.score = (game.score || 0) + 1;
    return {ok:true, correct};
  }

  function nextQuestion(game){
    if(!game) return null;
    game.index = (game.index || 0) + 1;
    if(game.index >= game.questions.length){
      game.finished = true;
      return null;
    }
    return getCurrentQuestion(game);
  }

  function resetGame(game){
    if(!game) return createGame([]);
    game.index = 0; game.score = 0; game.startedAt = Date.now(); game.finished = false;
    return game;
  }

  // Expose module for Node and window for browser
  if(typeof module !== 'undefined' && module.exports){
    module.exports = {createGame,getCurrentQuestion,checkAnswer,nextQuestion,resetGame};
  }
  if(typeof window !== 'undefined'){
    window.Quiz = {createGame,getCurrentQuestion,checkAnswer,nextQuestion,resetGame};
  }
})();