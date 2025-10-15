const canvas = document.getElementById('drawCanvas');
const ctx = canvas.getContext('2d');

let drawing = false;
let tool = 'pen';
let color = '#000000';
let penSize = 3;
let penEffect = 'normal';
let lastX = 0;
let lastY = 0;

// Separate drawing layer
let drawingLayer = document.createElement('canvas');
let dctx = drawingLayer.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    drawingLayer.width = window.innerWidth;
    drawingLayer.height = window.innerHeight;

    const bg = new Image();
    const bgUrl = document.body.style.backgroundImage.replace(/url\(['"]?(.*?)['"]?\)/i, '$1');
    bg.src = bgUrl;
    bg.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(bg, 0, 0, canvas.width, canvas.height);
        ctx.drawImage(drawingLayer, 0, 0);
    };
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

canvas.addEventListener('mousedown', (e) => {
    drawing = true;
    lastX = e.offsetX;
    lastY = e.offsetY;
});

canvas.addEventListener('mouseup', () => drawing = false);
canvas.addEventListener('mouseout', () => drawing = false);
canvas.addEventListener('mousemove', draw);

function setTool(selectedTool) {
    tool = selectedTool;
}

function setTool(selectedTool) {
    tool = selectedTool;
}

function setEffect(effect) {   
    penEffect = effect;
}

// Color picker
document.getElementById('colorPicker').addEventListener('input', (e) => {
    color = e.target.value;
});

// Pen size slider
document.getElementById('penSize').addEventListener('input', (e) => {
    penSize = e.target.value;
});

function draw(e) {
    if (!drawing) return;

    dctx.lineCap = 'round';
    dctx.lineJoin = 'round';

    if (tool === 'eraser') {
        const size = penSize;
        dctx.clearRect(e.offsetX - size/2, e.offsetY - size/2, size, size);
    } else {
        dctx.strokeStyle = color;
        dctx.fillStyle = color;
        dctx.lineWidth = penSize;

        if (penEffect === 'normal') {
            dctx.beginPath();
            dctx.moveTo(lastX, lastY);
            dctx.lineTo(e.offsetX, e.offsetY);
            dctx.stroke();
        } else if (penEffect === 'dotted') {
            // Draw dots along the path
            const dx = e.offsetX - lastX;
            const dy = e.offsetY - lastY;
            const distance = Math.sqrt(dx*dx + dy*dy);
            const steps = Math.floor(distance / 4); // distance between dots
            for (let i = 0; i < steps; i++) {
                const x = lastX + (dx/steps)*i;
                const y = lastY + (dy/steps)*i;
                dctx.beginPath();
                dctx.arc(x, y, penSize/2, 0, Math.PI*2);
                dctx.fill();
            }
        } else if (penEffect === 'calligraphy') {
            // angled thick line
            dctx.lineWidth = penSize * 2;
            dctx.beginPath();
            dctx.moveTo(lastX, lastY);
            dctx.lineTo(e.offsetX, e.offsetY);
            dctx.stroke();
        } else if (penEffect === 'spray') {
            // spray effect
            for (let i = 0; i < 10; i++) {
                const offsetX = Math.random() * penSize - penSize/2;
                const offsetY = Math.random() * penSize - penSize/2;
                dctx.beginPath();
                dctx.arc(e.offsetX + offsetX, e.offsetY + offsetY, 1, 0, Math.PI*2);
                dctx.fill();
            }
        }
    }

    lastX = e.offsetX;
    lastY = e.offsetY;
    redrawCanvas();
}





function redrawCanvas() {
    const bg = new Image();
    const bgUrl = document.body.style.backgroundImage.replace(/url\(['"]?(.*?)['"]?\)/i, '$1');
    bg.src = bgUrl;
    bg.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(bg, 0, 0, canvas.width, canvas.height);
        ctx.drawImage(drawingLayer, 0, 0);
    };
}

// Save drawing
function saveCanvas() {
    const link = document.createElement('a');
    link.download = 'my_art.png';

    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = canvas.width;
    tempCanvas.height = canvas.height;
    const tctx = tempCanvas.getContext('2d');

    const bg = new Image();
    const bgUrl = document.body.style.backgroundImage.replace(/url\(['"]?(.*?)['"]?\)/i, '$1');
    bg.src = bgUrl;
    bg.onload = () => {
        tctx.drawImage(bg, 0, 0, tempCanvas.width, tempCanvas.height);
        tctx.drawImage(drawingLayer, 0, 0);
        link.href = tempCanvas.toDataURL();
        link.click();
    };
}
