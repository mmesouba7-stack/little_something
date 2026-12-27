
/* PAGE NAVIGATION */

function showPage(pageId) {
  const pages = document.querySelectorAll('.page');

  pages.forEach(page => {
    page.classList.remove('active');
  });

  const selectedPage = document.getElementById(pageId);

  if (selectedPage) {
    selectedPage.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function begin() {
  showPage('letterPage');
}


/* OPEN THE ENVELOPE */

let letterHasOpened = false;

function openLetter() {
  if (letterHasOpened) return;

  letterHasOpened = true;

  const envelope = document.getElementById('envelope');
  const letter = document.getElementById('letterContent');
  const openButton = document.getElementById('openLetterButton');
  const continueButton = document.getElementById('continueButton');

  envelope.classList.add('open');
  openButton.style.display = 'none';

  setTimeout(() => {
    letter.classList.add('show');
    continueButton.hidden = false;
  }, 650);
}


/* APPRECIATION MESSAGES */

const reasons = [
  {
    title: 'You always listen',
    text: "You never make me feel like your words are too much. You listen, and somehow, that means more than you probably realise."
  },
  {
    title: 'You are considerate',
    text: "I love how you remember to ask if I'm okay or comfortable. It's such a simple thing, but it says so much about how considerate you are."
  },
  {
    title: 'You are always there',
    text: "There's something comforting about knowing I can count on you. Your presence means more to me than I can properly put into words."
  },
  {
    title: 'You understand me',
    text: "You have this way of understanding me, even when I'm not particularly good at explaining myself. I appreciate that more than you know."
  },
  {
    title: 'You notice the little things',
    text: "You notice the little things. The details other people might overlook, but you don't. And honestly, those little things make me feel seen."
  }
];


/* CREATE THE SKY FULL OF STARS */

const starsContainer = document.getElementById('stars');

const specialStarPositions = [
  { left: 16, top: 20 },
  { left: 72, top: 17 },
  { left: 43, top: 43 },
  { left: 23, top: 73 },
  { left: 78, top: 70 }
];

function createStars() {

  // Small decorative stars
  for (let i = 0; i < 45; i++) {
    const star = document.createElement('span');

    star.className = 'star';
    star.textContent = Math.random() > 0.5 ? '✦' : '✧';

    star.style.left = Math.random() * 94 + '%';
    star.style.top = Math.random() * 90 + '%';
    star.style.fontSize = (9 + Math.random() * 9) + 'px';
    star.style.animationDelay = Math.random() * 2 + 's';

    starsContainer.appendChild(star);
  }

  // Five special clickable stars
  reasons.forEach((reason, index) => {
    const star = document.createElement('button');

    star.className = 'star special';
    star.textContent = '✦';

    star.style.left = specialStarPositions[index].left + '%';
    star.style.top = specialStarPositions[index].top + '%';

    star.setAttribute('aria-label', 'Open message ' + (index + 1));

    star.addEventListener('click', () => {
      document.getElementById('reasonNumber').textContent =
        'A LITTLE REMINDER · ' + (index + 1) + ' OF 5';

      document.getElementById('reasonTitle').textContent =
        reason.title;

      document.getElementById('reasonText').textContent =
        reason.text;

      document.getElementById('reasonBox').classList.add('show');
    });

    starsContainer.appendChild(star);
  });
}

createStars();


/* CLOSE A STAR MESSAGE */

function closeReason() {
  document.getElementById('reasonBox').classList.remove('show');
}
