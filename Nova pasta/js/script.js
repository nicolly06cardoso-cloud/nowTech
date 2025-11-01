const prevButton = document.getElementById('prev');
const nextButton = document.getElementById('next');
const itens = document.querySelectorAll('.item');
const pontos = document.querySelectorAll('.ponto');
const numeroIndicador = document.querySelector('.numero');



let active = 0;
const total = itens.length;
let timer;


function update(direction) {

    document.querySelector('.item.active').classList.remove('active');
    document.querySelector('.ponto.active').classList.remove('active');

    if (direction > 0) {
        active++;
        if (active >= total) {
            active = 0; 
        }

    }else if (direction < 0) {
        active--;
        if (active < 0) {
            active = total - 1; 
        }
    }

    itens[active].classList.add('active');
    pontos[active].classList.add('active');

    numeroIndicador.textContent = String(active + 1).padStart(2, '0');

}

function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => update(1), 5000);
}

prevButton.addEventListener('click', () => {
    update(-1);
    startTimer();
});

nextButton.addEventListener('click', () => {
    update(1);
    startTimer();
});