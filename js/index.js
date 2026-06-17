const card = document.querySelector('.card');
const idEl = document.getElementById('advice-id');
const quoteEl = document.getElementById('advice-text');
const btn = document.getElementById('dice-btn');

async function fetchAdvice() {
    card.classList.add('card--loading');
    btn.disabled = true;

    try {
        const response = await fetch(`https://api.adviceslip.com/advice?t=${Date.now()}`);
        const data = await response.json();
        const { id, advice } = data.slip;

        idEl.textContent = id;
        quoteEl.textContent = `"${advice}"`;
    } catch {
        quoteEl.textContent = '"Could not load advice. Please try again."';
    } finally {
        card.classList.remove('card--loading');
        btn.disabled = false;
    }
}

btn.addEventListener('click', fetchAdvice);

// Load one on page open
fetchAdvice();