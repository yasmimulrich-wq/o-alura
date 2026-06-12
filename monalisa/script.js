// Canvas e contexto
const canvas = document.getElementById('monalisaCanvas');
const ctx = canvas.getContext('2d');

// Variáveis para rastrear o movimento do mouse
let mouseX = canvas.width / 2;
let mouseY = canvas.height / 2;

// Cores originais da Monalisa
const cores = {
    pele: '#d4a574',
    pelea: '#c89560',
    peleEscura: '#8b6f47',
    cabelo: '#3d2817',
    olho: '#4a3728',
    branco: '#faf6f1',
    marrom: '#5c4033',
    terra: '#a0826d',
    verde: '#6b8e5f',
    azul: '#7ba3a3',
    fundo: '#b8a589'
};

// Função para desenhar a Monalisa
function desenharMonalisa() {
    // Limpar canvas
    ctx.fillStyle = cores.fundo;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Desenhar fundo com paisagem
    desenharFundoPaisagem();

    // Desenhar corpo
    desenharCorpo();

    // Desenhar rosto
    desenharRosto();

    // Desenhar cabelo
    desenharCabelo();

    // Desenhar olhos com interatividade
    desenharOlhos();

    // Desenhar nariz
    desenharNariz();

    // Desenhar boca (sorriso misterioso)
    desenharBoca();

    // Desenhar mãos
    desenharMaos();
}

// Desenhar fundo com paisagem
function desenharFundoPaisagem() {
    // Céu
    ctx.fillStyle = cores.azul;
    ctx.fillRect(0, 0, canvas.width, canvas.height * 0.6);

    // Terra/Paisagem
    ctx.fillStyle = cores.verde;
    ctx.fillRect(0, canvas.height * 0.5, canvas.width, canvas.height * 0.5);

    // Rio/Água
    ctx.fillStyle = '#6a9fa5';
    ctx.fillRect(canvas.width * 0.3, canvas.height * 0.55, canvas.width * 0.4, canvas.height * 0.25);

    // Montanhas ao fundo (esquerda)
    ctx.fillStyle = '#7a8a7a';
    ctx.beginPath();
    ctx.moveTo(0, canvas.height * 0.5);
    ctx.lineTo(canvas.width * 0.2, canvas.height * 0.35);
    ctx.lineTo(canvas.width * 0.35, canvas.height * 0.5);
    ctx.fill();

    // Montanhas ao fundo (direita)
    ctx.fillStyle = '#8a9a8a';
    ctx.beginPath();
    ctx.moveTo(canvas.width * 0.65, canvas.height * 0.5);
    ctx.lineTo(canvas.width * 0.8, canvas.height * 0.3);
    ctx.lineTo(canvas.width, canvas.height * 0.5);
    ctx.fill();
}

// Desenhar corpo
function desenharCorpo() {
    ctx.fillStyle = cores.pele;

    // Ombros
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2, canvas.height * 0.45, 120, 80, 0, 0, Math.PI * 2);
    ctx.fill();

    // Braço direito (da perspectiva do espectador - esquerdo da figura)
    ctx.beginPath();
    ctx.ellipse(canvas.width * 0.25, canvas.height * 0.55, 40, 100, Math.PI * 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Braço esquerdo (da perspectiva do espectador - direito da figura)
    ctx.beginPath();
    ctx.ellipse(canvas.width * 0.75, canvas.height * 0.60, 35, 95, -Math.PI * 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Peito/Vestido
    ctx.fillStyle = '#2d1810';
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2, canvas.height * 0.52, 100, 120, 0, 0, Math.PI * 2);
    ctx.fill();

    // Detalhe do vestido
    ctx.strokeStyle = '#1a0f0a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(canvas.width * 0.4, canvas.height * 0.5);
    ctx.quadraticCurveTo(canvas.width / 2, canvas.height * 0.55, canvas.width * 0.6, canvas.height * 0.5);
    ctx.stroke();
}

// Desenhar rosto
function desenharRosto() {
    ctx.fillStyle = cores.pele;

    // Rosto principal
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2, canvas.height * 0.3, 90, 110, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sombra no queixo (profundidade)
    ctx.fillStyle = cores.pelea;
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2, canvas.height * 0.38, 75, 40, 0, 0, Math.PI * 2);
    ctx.fill();

    // Sombra nos lados do rosto
    ctx.fillStyle = cores.peleEscura;
    ctx.beginPath();
    ctx.ellipse(canvas.width * 0.35, canvas.height * 0.28, 30, 70, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(canvas.width * 0.65, canvas.height * 0.28, 30, 70, 0, 0, Math.PI * 2);
    ctx.fill();
}

// Desenhar cabelo
function desenharCabelo() {
    ctx.fillStyle = cores.cabelo;

    // Cabelo principal
    ctx.beginPath();
    ctx.ellipse(canvas.width / 2, canvas.height * 0.22, 95, 80, 0, 0, Math.PI * 2);
    ctx.fill();

    // Franja
    ctx.beginPath();
    ctx.moveTo(canvas.width * 0.35, canvas.height * 0.2);
    ctx.quadraticCurveTo(canvas.width / 2, canvas.height * 0.12, canvas.width * 0.65, canvas.height * 0.2);
    ctx.lineTo(canvas.width * 0.65, canvas.height * 0.25);
    ctx.quadraticCurveTo(canvas.width / 2, canvas.height * 0.17, canvas.width * 0.35, canvas.height * 0.25);
    ctx.fill();

    // Cabelo nos ombros
    ctx.beginPath();
    ctx.ellipse(canvas.width * 0.3, canvas.height * 0.35, 35, 60, Math.PI * 0.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(canvas.width * 0.7, canvas.height * 0.35, 35, 60, -Math.PI * 0.2, 0, Math.PI * 2);
    ctx.fill();
}

// Desenhar olhos com interatividade (seguindo o mouse)
function desenharOlhos() {
    // Função auxiliar para desenhar um olho que segue o mouse
    function desenharOlho(x, y, raioExterno = 18, raioInterno = 10) {
        // Branco do olho
        ctx.fillStyle = cores.branco;
        ctx.beginPath();
        ctx.ellipse(x, y, raioExterno, raioExterno * 1.2, 0, 0, Math.PI * 2);
        ctx.fill();

        // Sombra do olho
        ctx.fillStyle = cores.peleEscura;
        ctx.fillRect(x - raioExterno * 0.3, y - raioExterno * 0.4, raioExterno * 0.6, raioExterno * 0.3);

        // Calcular o ângulo e a distância para o mouse
        const deltaX = mouseX - x;
        const deltaY = mouseY - y;
        const distancia = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        const angulo = Math.atan2(deltaY, deltaX);

        // Posição da íris (seguindo o mouse)
        const distanciaIris = Math.min(distancia / 100, raioExterno - raioInterno);
        const irisX = x + Math.cos(angulo) * distanciaIris;
        const irisY = y + Math.sin(angulo) * distanciaIris;

        // Desenhar íris
        ctx.fillStyle = cores.olho;
        ctx.beginPath();
        ctx.ellipse(irisX, irisY, raioInterno, raioInterno, 0, 0, Math.PI * 2);
        ctx.fill();

        // Destaque na íris (reflexo)
        ctx.fillStyle = cores.branco;
        ctx.beginPath();
        ctx.ellipse(irisX - raioInterno * 0.4, irisY - raioInterno * 0.3, raioInterno * 0.5, raioInterno * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Pupila
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.ellipse(irisX, irisY, raioInterno * 0.5, raioInterno * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    // Desenhar olho esquerdo (esquerdo do espectador)
    desenharOlho(canvas.width * 0.38, canvas.height * 0.26);

    // Desenhar olho direito (direito do espectador)
    desenharOlho(canvas.width * 0.62, canvas.height * 0.26);
}

// Desenhar nariz
function desenharNariz() {
    ctx.strokeStyle = cores.peleEscura;
    ctx.lineWidth = 2;

    // Linha do nariz
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, canvas.height * 0.25);
    ctx.lineTo(canvas.width / 2, canvas.height * 0.32);
    ctx.stroke();

    // Asas do nariz
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, canvas.height * 0.32);
    ctx.lineTo(canvas.width * 0.47, canvas.height * 0.335);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, canvas.height * 0.32);
    ctx.lineTo(canvas.width * 0.53, canvas.height * 0.335);
    ctx.stroke();
}

// Desenhar boca (sorriso misterioso)
function desenharBoca() {
    ctx.strokeStyle = cores.peleEscura;
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';

    // Sorriso superior
    ctx.beginPath();
    ctx.moveTo(canvas.width * 0.42, canvas.height * 0.365);
    ctx.quadraticCurveTo(canvas.width / 2, canvas.height * 0.39, canvas.width * 0.58, canvas.height * 0.365);
    ctx.stroke();

    // Sorriso inferior
    ctx.beginPath();
    ctx.moveTo(canvas.width * 0.42, canvas.height * 0.365);
    ctx.quadraticCurveTo(canvas.width / 2, canvas.height * 0.38, canvas.width * 0.58, canvas.height * 0.365);
    ctx.stroke();

    // Preenchimento do lábio com cor mais clara
    ctx.fillStyle = cores.pelea;
    ctx.beginPath();
    ctx.moveTo(canvas.width * 0.42, canvas.height * 0.365);
    ctx.quadraticCurveTo(canvas.width / 2, canvas.height * 0.38, canvas.width * 0.58, canvas.height * 0.365);
    ctx.quadraticCurveTo(canvas.width / 2, canvas.height * 0.375, canvas.width * 0.42, canvas.height * 0.365);
    ctx.fill();
}

// Desenhar mãos
function desenharMaos() {
    ctx.fillStyle = cores.pele;

    // Mão esquerda (esquerdo do espectador)
    ctx.beginPath();
    ctx.ellipse(canvas.width * 0.2, canvas.height * 0.55, 25, 45, Math.PI * 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Dedos da mão esquerda
    for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.ellipse(
            canvas.width * 0.18 + i * 8,
            canvas.height * 0.62,
            5,
            15,
            Math.PI * 0.2,
            0,
            Math.PI * 2
        );
        ctx.fill();
    }

    // Mão direita (direito do espectador)
    ctx.beginPath();
    ctx.ellipse(canvas.width * 0.8, canvas.height * 0.6, 23, 42, -Math.PI * 0.25, 0, Math.PI * 2);
    ctx.fill();

    // Dedos da mão direita
    for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.ellipse(
            canvas.width * 0.82 - i * 8,
            canvas.height * 0.66,
            5,
            14,
            -Math.PI * 0.25,
            0,
            Math.PI * 2
        );
        ctx.fill();
    }
}

// Event listener para rastrear movimento do mouse
document.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
});

// Rastrear movimento do touch (para dispositivos móveis)
document.addEventListener('touchmove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0];
    mouseX = touch.clientX - rect.left;
    mouseY = touch.clientY - rect.top;
});

// Retornar ao centro quando mouse sair do canvas
canvas.addEventListener('mouseleave', () => {
    mouseX = canvas.width / 2;
    mouseY = canvas.height / 2;
});

// Animar a Monalisa
function animar() {
    desenharMonalisa();
    requestAnimationFrame(animar);
}

// Iniciar animação quando a página carregar
window.addEventListener('load', () => {
    animar();
});

// Garantir que o canvas se redimensione responsivamente
function redimensionarCanvas() {
    const containerWidth = canvas.parentElement.clientWidth;
    const scale = Math.min(containerWidth / 600, 1);
    
    canvas.style.width = (600 * scale) + 'px';
    canvas.style.height = (800 * scale) + 'px';
}

window.addEventListener('resize', redimensionarCanvas);
redimensionarCanvas();
