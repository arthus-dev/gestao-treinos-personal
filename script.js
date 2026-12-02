const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const scoreValue = document.getElementById('score-value');
const gameOverImg = document.getElementById('game-over-img');

let score = 0;
let canScore = true;
let isGameOver = false;

function jump() {
    if (isGameOver) return;

    if (!mario.classList.contains('jump')) {
        mario.classList.add('jump');

        if (canScore) {
            score++;
            scoreValue.textContent = score;
            canScore = false;
        }

        setTimeout(() => {
            mario.classList.remove('jump');
            canScore = true;
        }, 500);
    }
}

// Lógica de ações (Pulo ou Recarregar)
function handleAction(event) {
    if (isGameOver) {
        // Se já deu Game Over, qualquer clique/toque recarrega a página para reiniciar
        location.reload();
        return;
    }

    if (event.type === 'keydown') {
        if (event.key === 'ArrowUp' || event.key === ' ') {
            jump();
        }
    } else {
        jump();
    }
}

// Eventos para Computador e Celular
document.addEventListener('keydown', handleAction);

document.addEventListener('touchstart', (event) => {
    // Evita zoom e rolagem ao tocar rápido no celular
    if (event.cancelable) event.preventDefault();
    handleAction(event);
}, { passive: false });

document.addEventListener('click', (event) => {
    // Evita duplo disparo se o navegador já capturou o touchstart
    if (event.pointerType === 'mouse') {
        handleAction(event);
    }
});

// Loop de colisão
const loop = setInterval(() => {
    const pipePosition = pipe.offsetLeft;
    const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

    // Ajuste dinâmico de sensibilidade baseado no tamanho da tela
    const isMobile = window.innerWidth <= 600;
    const collisionPipePos = isMobile ? 80 : 120;
    const collisionMarioHeight = isMobile ? 50 : 80;

    if (pipePosition <= collisionPipePos && pipePosition > 0 && marioPosition < collisionMarioHeight) {
        isGameOver = true;

        pipe.style.animation = 'none';
        pipe.style.left = `${pipePosition}px`;

        mario.style.animation = 'none';
        mario.style.bottom = `${marioPosition}px`;

        mario.src = 'mario-sad.png';
        mario.style.width = isMobile ? '60px' : '100px';
        mario.style.marginLeft = isMobile ? '15px' : '35px';

        gameOverImg.style.display = 'block';

        clearInterval(loop);
    }
}, 10);