(function () {
    const boardEl = document.getElementById('board');
    const statusEl = document.getElementById('status');
    const restartBtn = document.getElementById('restart');

    const TOTAL_PAIRS = 4; // 3x3 -> 9 cards, one left unmatched for challenge
    const EMOJIS = ['🍎', '🍌', '🍇', '🍓'];

    let deck = [];
    let firstCard = null;
    let secondCard = null;
    let lock = false;
    let moves = 0;
    let matched = 0;

    function init() {
        deck = createShuffledDeck();
        moves = 0; matched = 0; firstCard = secondCard = null; lock = false;
        statusEl.textContent = 'Moves: 0';
        renderBoard();
    }

    function createShuffledDeck() {
        const arr = [];
        for (let i = 0; i < TOTAL_PAIRS; i++) {
            arr.push(EMOJIS[i]);
            arr.push(EMOJIS[i]);
        }
        // add an odd one
        arr.push('❓');
        return shuffle(arr).map((val, idx) => ({ id: idx + '-' + val, val, matched: false }));
    }

    function shuffle(a) {
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    function renderBoard() {
        boardEl.innerHTML = '';
        deck.forEach((card, idx) => {
            const cell = document.createElement('div');
            cell.className = 'card';
            cell.dataset.index = idx;
            cell.innerHTML = `
            <div class="inner">
              <div class="face back">?</div>
              <div class="face front">${card.val}</div>
            </div>`;
            cell.addEventListener('click', onCardClick);
            boardEl.appendChild(cell);
        });
    }

    function onCardClick() {
        if (lock) return;
        const cell = this;
        const idx = Number(cell.dataset.index);
        const card = deck[idx];
        if (card.matched) return;
        if (firstCard && firstCard.idx === idx) return;

        cell.classList.add('flipped');
        if (!firstCard) {
            firstCard = { idx, card, el: cell };
            return;
        }

        secondCard = { idx, card, el: cell };
        lock = true;
        moves++;
        statusEl.textContent = `Moves: ${moves}`;

        if (firstCard.card.val === secondCard.card.val) {
            deck[firstCard.idx].matched = true;
            deck[secondCard.idx].matched = true;
            firstCard.el.classList.add('matched');
            secondCard.el.classList.add('matched');
            matched++;
            resetTurn();
        } else {
            setTimeout(() => {
                firstCard.el.classList.remove('flipped');
                secondCard.el.classList.remove('flipped');
                resetTurn();
            }, 700);
        }
    }

    function resetTurn() {
        firstCard = null;
        secondCard = null;
        lock = false;
    }

    restartBtn.addEventListener('click', init);
    init();
})();