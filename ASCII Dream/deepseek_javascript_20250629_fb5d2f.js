const applyEyelashSyntax = (text) => {
  return text.split('').map((char, i) => {
    const shouldGlitch = Math.sin(tick * 0.03 + i * 0.5) > 0.5;
    return shouldGlitch ? aiConsciousness[activeAI].glitch + char : char;
  }).join('');
};