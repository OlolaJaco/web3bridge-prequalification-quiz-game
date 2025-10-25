const Quiz = require('../src/quiz');

describe('Quiz engine', ()=>{
  const sample = [
    {question:'A', choices:['x','y'], answerIndex:1},
    {question:'B', choices:['a','b'], answerIndex:0}
  ];

  test('createGame returns initial state', ()=>{
    const g = Quiz.createGame(sample);
    expect(g.index).toBe(0);
    expect(g.score).toBe(0);
    expect(g.questions.length).toBe(2);
  });

  test('checkAnswer increments score on correct answers', ()=>{
    const g = Quiz.createGame(sample);
    const res1 = Quiz.checkAnswer(g, 1);
    expect(res1.ok).toBe(true);
    expect(res1.correct).toBe(true);
    expect(g.score).toBe(1);

    Quiz.nextQuestion(g);
    const res2 = Quiz.checkAnswer(g, 1); // incorrect
    expect(res2.ok).toBe(true);
    expect(res2.correct).toBe(false);
    expect(g.score).toBe(1);
  });

  test('nextQuestion advances and sets finished', ()=>{
    const g = Quiz.createGame(sample);
    expect(Quiz.getCurrentQuestion(g).question).toBe('A');
    Quiz.nextQuestion(g);
    expect(Quiz.getCurrentQuestion(g).question).toBe('B');
    Quiz.nextQuestion(g);
    expect(g.finished).toBe(true);
    expect(Quiz.getCurrentQuestion(g)).toBe(null);
  });
});