// Canvas 字符雨：为「新年快乐」主题改写（原版：I LOVE U）
var canvas = document.getElementById('canvas-matrix'),
    ctx = canvas.getContext('2d');

var letters = '2027 ❤ NEW YEAR ❤ 新年快乐 ❤ LOVE ❤ ';
letters = letters.split('');

var fontSize = 12,
    columns = 0,
    drops = [];

function setup() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    fontSize = window.innerWidth < 640 ? 12 : 16;
    columns = Math.floor(canvas.width / fontSize);
    drops = [];
    for (var i = 0; i < columns; i++) {
        drops[i] = Math.floor(Math.random() * -40);
    }
    ctx.font = fontSize + 'px "PingFang SC", "Microsoft YaHei", monospace';
}
setup();
window.addEventListener('resize', setup);

function draw() {
    ctx.fillStyle = 'rgba(0, 0, 0, .1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (var i = 0; i < drops.length; i++) {
        var text = letters[Math.floor(Math.random() * letters.length)];
        ctx.fillStyle = Math.random() > 0.92 ? '#ffd1e8' : '#ff5ba5';
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        drops[i]++;
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.95) {
            drops[i] = 0;
        }
    }
}

setInterval(draw, 50);
