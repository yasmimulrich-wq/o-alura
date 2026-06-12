# Monalisa Interativa 🎨

Uma arte interativa criada como projeto do Alura, recriando a famosa pintura "Mona Lisa" de Leonardo da Vinci com elementos interativos usando HTML5 Canvas.

## ✨ Características

- **Arte interativa 100% customizada** - Todos os elementos desenhados com Canvas
- **Olhos que seguem o cursor** - Os olhos da Monalisa acompanham o movimento do seu mouse
- **Cores originais da obra** - Utiliza a paleta de cores da pintura renascentista original
- **Responsivo** - Funciona em diferentes tamanhos de tela
- **Suporta touch** - Compatível com dispositivos móveis

## 📁 Arquivos do Projeto

- **index.html** - Estrutura HTML da página
- **styles.css** - Estilos e layout responsivo
- **script.js** - Lógica interativa com Canvas 2D
- **README.md** - Este arquivo com documentação

## 🚀 Como Usar

1. Clone ou baixe os arquivos
2. Abra o arquivo `index.html` em seu navegador
3. Mova o cursor sobre a imagem para ver os olhos seguirem seu movimento
4. Defrute da arte interativa!

## 🎯 Funcionalidades Principais

### 1. Desenho Completo da Monalisa
- Rosto com tons de pele realistas
- Cabelo com detalhes
- Corpo e mãos
- Olhos expressivos
- Nariz e boca com o sorriso misterioso
- Fundo com paisagem (montanhas e rio)

### 2. Interatividade dos Olhos
```javascript
// Os olhos seguem o mouse calculando ângulos e distâncias
const deltaX = mouseX - x;
const deltaY = mouseY - y;
const distancia = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
const angulo = Math.atan2(deltaY, deltaX);
```

### 3. Paleta de Cores Autêntica
```javascript
const cores = {
    pele: '#d4a574',
    cabelo: '#3d2817',
    olho: '#4a3728',
    verde: '#6b8e5f',
    azul: '#7ba3a3'
};
```

## 📚 Tecnologias Utilizadas

- **HTML5** - Estrutura semântica e Canvas
- **CSS3** - Estilos e responsividade
- **JavaScript Vanilla** - Lógica interativa sem dependências externas

## 💡 Conceitos Implementados

- HTML5 Canvas 2D
- Event Listeners (mousemove, touchmove)
- Cálculo de ângulos com Math.atan2()
- Transformações geométricas (ellipse, quadraticCurve)
- RequestAnimationFrame para animação suave
- Responsividade com CSS Media Queries

## 🔧 Personalizações Possíveis

Você pode modificar:
- As cores no objeto `cores` em `script.js`
- O tamanho do canvas no `index.html`
- A sensibilidade dos olhos ajustando `distanciaIris`
- Adicionar mais elementos ao desenho

## 📱 Compatibilidade

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Dispositivos móveis (iOS/Android)

## 🎓 Aprendizado

Este projeto é ótimo para aprender:
- Como usar HTML5 Canvas
- Manipulação de coordenadas 2D
- Event handling em JavaScript
- Animações com requestAnimationFrame
- Design responsivo

## 📝 Licença

Projeto educacional criado para Alura.

---

**Autor:** Yasmim Ulrich  
**Projeto:** Arte Interativa Alura  
**Data:** 2026