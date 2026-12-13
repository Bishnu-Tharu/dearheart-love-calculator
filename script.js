'use strict';

// ===================================
// 01. SELECT ELEMENTS
// ===================================

const form = document.getElementById('love-form');

const firstName = document.getElementById('firstName');
const secondName = document.getElementById('secondName');

const calculateButton = document.getElementById('calculate-btn');

const errorMessage = document.getElementById('error-message');

const emptyResult = document.getElementById('empty-result');
const resultContent = document.getElementById('result-content');

const scoreNumber = document.getElementById('score-number');
const scoreFill = document.getElementById('score-fill');

const resultTitle = document.getElementById('result-title');
const resultDescription = document.getElementById('result-description');
const resultNames = document.getElementById('result-names');

const copyButton = document.getElementById('copy-button');
const shareButton = document.getElementById('share-button');

const historyList = document.getElementById('history-list');
const clearHistoryButton = document.getElementById('clear-history');

let currentResult = null;

// ===================================
// 02. CALCULATE SCORE
// ===================================

function calculateLove(name1, name2) {
  // Sorting makes the result independent
  // of the order in which names are entered.

  const names = [name1, name2].sort();

  const combined = names.join('|');

  let hash = 0;

  for (const character of combined) {
    hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  }

  return hash % 101;
}

// ===================================
// 03. GET RESULT DESCRIPTION
// ===================================

function getResultDetails(score) {
  if (score >= 90) {
    return {
      title: 'A beautiful possibility.',
      description: 'An impressive score! A lovely result for this playful little experiment.',
    };
  }

  if (score >= 75) {
    return {
      title: 'A lovely connection.',
      description: 'A wonderful result. Sometimes the best moments begin with curiosity.',
    };
  }

  if (score >= 50) {
    return {
      title: 'Something interesting.',
      description: 'A pleasant combination. Keep discovering the little things.',
    };
  }

  return {
    title: 'A new little story.',
    description: 'Every connection is unique. This is simply one fun way to explore names.',
  };
}

// ===================================
// 04. ANIMATE SCORE
// ===================================

function animateScore(target) {
  const duration = 1200;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;

    const progress = Math.min(elapsed / duration, 1);

    // Ease-out animation.
    const easedProgress = 1 - Math.pow(1 - progress, 3);

    const current = Math.round(target * easedProgress);

    scoreNumber.textContent = current;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

// ===================================
// 05. DISPLAY RESULT
// ===================================

function displayResult(name1, name2, score) {
  const details = getResultDetails(score);

  emptyResult.style.display = 'none';

  resultContent.classList.add('show');

  resultTitle.textContent = details.title;

  resultDescription.textContent = details.description;

  resultNames.textContent = `${name1}  ♡  ${name2}`;

  scoreNumber.textContent = '0';

  scoreFill.style.width = '0%';

  animateScore(score);

  requestAnimationFrame(() => {
    scoreFill.style.width = `${score}%`;
  });

  currentResult = {
    name1,
    name2,
    score,
    title: details.title,
  };
}

// ===================================
// 06. VALIDATE NAMES
// ===================================

function validateNames(name1, name2) {
  const namePattern = /^[\p{L}][\p{L}\s'-]*$/u;

  if (!name1 || !name2) {
    return 'Please enter both names.';
  }

  if (!namePattern.test(name1) || !namePattern.test(name2)) {
    return 'Please enter valid names using letters only.';
  }

  if (name1.toLowerCase() === name2.toLowerCase()) {
    return 'Please enter two different names.';
  }

  return null;
}

// ===================================
// 07. FORM SUBMISSION
// ===================================

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name1 = firstName.value.trim();
  const name2 = secondName.value.trim();

  const error = validateNames(name1, name2);

  errorMessage.textContent = '';

  if (error) {
    errorMessage.textContent = error;

    return;
  }

  calculateButton.disabled = true;

  calculateButton.querySelector('span:first-child').textContent = 'Discovering...';

  setTimeout(() => {
    const score = calculateLove(name1.toLowerCase(), name2.toLowerCase());

    displayResult(name1, name2, score);

    saveHistory(name1, name2, score);

    calculateButton.disabled = false;

    calculateButton.querySelector('span:first-child').textContent = 'Discover compatibility';
  }, 500);
});

// ===================================
// 08. HISTORY MANAGEMENT
// ===================================

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem('dearheartHistory')) || [];
  } catch {
    return [];
  }
}

function saveHistory(name1, name2, score) {
  const history = getHistory();

  history.unshift({
    name1,
    name2,
    score,
    date: new Date().toLocaleDateString(),
  });

  // Keep only the latest 8 results.
  history.splice(8);

  localStorage.setItem('dearheartHistory', JSON.stringify(history));

  renderHistory();
}

function renderHistory() {
  const history = getHistory();

  historyList.replaceChildren();

  if (history.length === 0) {
    const empty = document.createElement('p');

    empty.className = 'history-empty';

    empty.textContent = 'Your previous results will appear here.';

    historyList.appendChild(empty);

    return;
  }

  history.forEach((item) => {
    const card = document.createElement('div');

    card.className = 'history-item';

    const details = document.createElement('div');

    const names = document.createElement('p');

    names.className = 'history-names';

    names.textContent = `${item.name1} ♡ ${item.name2}`;

    const date = document.createElement('p');

    date.className = 'history-date';

    date.textContent = item.date;

    details.append(names, date);

    const score = document.createElement('span');

    score.className = 'history-score';

    score.textContent = `${item.score}%`;

    card.append(details, score);

    historyList.appendChild(card);
  });
}

// ===================================
// 09. CLEAR HISTORY
// ===================================

clearHistoryButton.addEventListener('click', () => {
  localStorage.removeItem('dearheartHistory');

  renderHistory();
});

// ===================================
// 10. COPY RESULT
// ===================================

copyButton.addEventListener('click', async () => {
  if (!currentResult) return;

  const text = `${currentResult.name1} + ${currentResult.name2}: ` + `${currentResult.score}% — ${currentResult.title}`;

  try {
    await navigator.clipboard.writeText(text);

    copyButton.textContent = 'Copied ✓';

    setTimeout(() => {
      copyButton.textContent = 'Copy result ↗';
    }, 1500);
  } catch {
    copyButton.textContent = 'Copy unavailable';
  }
});

// ===================================
// 11. SHARE RESULT
// ===================================

shareButton.addEventListener('click', async () => {
  if (!currentResult) return;

  const text = `${currentResult.name1} + ${currentResult.name2} = ` + `${currentResult.score}% compatibility!`;

  if (navigator.share) {
    try {
      await navigator.share({
        title: 'Dearheart',
        text,
      });
    } catch (error) {
      if (error.name !== 'AbortError') {
        console.error('Sharing failed:', error);
      }
    }
  } else {
    try {
      await navigator.clipboard.writeText(text);

      shareButton.textContent = 'Copied ✓';

      setTimeout(() => {
        shareButton.textContent = 'Share ↗';
      }, 1500);
    } catch {
      shareButton.textContent = 'Share unavailable';
    }
  }
});

// ===================================
// 12. INITIALIZE APPLICATION
// ===================================

renderHistory();
