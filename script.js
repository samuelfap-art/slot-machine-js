const symbols = ['🍒', '🍋', '🍇', '🔔', '💎', '7️⃣'];

const reel1 = document.getElementById('reel1');
const reel2 = document.getElementById('reel2');
const reel3 = document.getElementById('reel3');
const creditsInput = document.getElementById('credits-input');
const betInput = document.getElementById('bet-input');
const messageDisplay = document.getElementById('message');
const spinBtn = document.getElementById('spin-btn');

spinBtn.addEventListener('click', () => {
    // Lê os valores atuais escritos pelo utilizador
    let credits = parseInt(creditsInput.value) || 0;
    const bet = parseInt(betInput.value) || 0;

    if (bet <= 0) {
        messageDisplay.textContent = "A aposta tem de ser maior que 0!";
        return;
    }

    if (credits < bet) {
        messageDisplay.textContent = "Sem créditos suficientes!";
        return;
    }

    // Desconta a aposta e atualiza a caixa de créditos
    credits -= bet;
    creditsInput.value = credits;

    // Bloqueia botões e caixas durante a jogada
    spinBtn.disabled = true;
    creditsInput.disabled = true;
    betInput.disabled = true;
    messageDisplay.textContent = "A girar...";

    let spins = 0;
    const interval = setInterval(() => {
        reel1.textContent = getRandomSymbol();
        reel2.textContent = getRandomSymbol();
        reel3.textContent = getRandomSymbol();
        spins++;

        if (spins > 15) {
            clearInterval(interval);
            checkWin(credits, bet);
            
            // Desbloqueia tudo no fim da jogada
            spinBtn.disabled = false;
            creditsInput.disabled = false;
            betInput.disabled = false;
        }
    }, 80);
});

function getRandomSymbol() {
    return symbols[Math.floor(Math.random() * symbols.length)];
}

function checkWin(currentCredits, bet) {
    const s1 = reel1.textContent;
    const s2 = reel2.textContent;
    const s3 = reel3.textContent;

    if (s1 === s2 && s2 === s3) {
        // Multiplica a aposta por 20 (para 777) ou por 5 (outros iguais)
        const multiplier = s1 === '7️⃣' ? 20 : 5;
        const prize = bet * multiplier;
        currentCredits += prize;
        messageDisplay.textContent = `🎉 JACKPOT! Ganhaste ${prize} créditos!`;
    } else if (s1 === s2 || s2 === s3 || s1 === s3) {
        // Multiplica a aposta por 1.5 (arredondado para cima)
        const prize = Math.ceil(bet * 1.5);
        currentCredits += prize;
        messageDisplay.textContent = `✨ Par! Ganhaste ${prize} créditos!`;
    } else {
        messageDisplay.textContent = "Tenta novamente!";
    }
    
    creditsInput.value = currentCredits;
}
