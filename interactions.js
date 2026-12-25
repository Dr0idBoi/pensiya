(() => {
  const groups = [
    ['.station[data-step]', '.flow-detail'],
    ['.segmented button[data-budget]', '.insight'],
    ['.persona-controls button[data-person]', '#persona-content']
  ];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function reveal(target) {
    if (!target || reduced.matches) return;
    target.classList.remove('interaction-enter');
    void target.offsetWidth;
    target.classList.add('interaction-enter');
  }
  for (const [selector, panel] of groups) {
    const buttons = Array.from(document.querySelectorAll(selector));
    for (const [i, button] of buttons.entries()) {
      button.addEventListener('keydown', e => {
        if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
        const next = { ArrowRight:(i+1)%buttons.length, ArrowLeft:(i+buttons.length-1)%buttons.length, Home:0, End:buttons.length-1 }[e.key];
        if (next === undefined) return;
        e.preventDefault();
        buttons[next].focus();
        buttons[next].click();
      });
      button.addEventListener('click', () => {
        if (button.matches('.station')) {
          buttons.forEach((s,j) => s.classList.toggle('trail-passed', j<i));
          document.querySelectorAll('.flow .connector').forEach((s,j) => s.classList.toggle('trail-passed',j<i));
        }
        reveal(document.querySelector(panel));
      });
    }
  }
  const feedback = document.querySelector('#quiz-feedback');
  if (feedback && !feedback.hasAttribute('aria-live')) feedback.setAttribute('aria-live','polite');
  document.querySelector('#quiz-buttons')?.addEventListener('click', e => {
    if (e.target.closest('button')) reveal(feedback);
  });
  document.querySelector('#next-question')?.addEventListener('click', () => {
    const question = document.querySelector('#question');
    if (question) { question.tabIndex = -1; question.focus({preventScroll:true}); reveal(question); }
  });
})();
