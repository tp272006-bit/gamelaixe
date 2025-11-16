const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const w = canvas.width;
const h = canvas.height;

// Load ảnh
const carImg = new Image();
carImg.src = "car.png";

const obstacleImg = new Image();
obstacleImg.src = "obstacle.png";

const rewardImg = new Image();
rewardImg.src = "coin.png";

// xe
const car = {
    x: w / 2,
    y: h / 2,
    w: 40,
    h: 60,
    angle: -Math.PI / 2,
    speed: 1.5
};

// Danh sách phần thưởng + vật cản
let obstacle = [];
let rewards = [];

// random
function rand(min, max) {
    return Math.random() * (max - min) + min;
}

// Khởi tạo vật cản + thưởng
function initEntities() {
    for (let i = 0; i < 6; i++) {
        obstacle.push({
            x: rand(0, w - 60),
            y: rand(0, h - 60),
            w: 60,
            h: 60
        });
    }

    for (let i = 0; i < 10; i++) {
        rewards.push({
            x: rand(20, w - 20),
            y: rand(20, h - 20),
            r: 20,
            collected: false
        })
    }
}

// Vẽ xe
function drawCar() {
    ctx.save();
    ctx.translate(car.x, car.y);
    ctx.rotate(car.angle);
    ctx.drawImage(carImg, -car.w / 2, -car.h / 2, car.w, car.h);
    ctx.restore();
}

// Vật cản
function drawObstacles() {
    for (let ob of obstacle) {
        ctx.drawImage(obstacleImg, ob.x, ob.y, ob.w, ob.h);
    }
}

// Phần thưởng
function drawRewards() {
    for (let r of rewards) {
        if (!r.collected) {
            ctx.drawImage(rewardImg, r.x - r.r, r.y - r.r, r.r * 2, r.r * 2);
        }
    }
}

// Điều khiển
let keys = {};
window.addEventListener("keydown", e => keys[e.key] = true);
window.addEventListener("keyup", e => keys[e.key] = false);

// Cập nhật game
function update() {

    if (keys["Control"]) car.speed = 3;
    else car.speed = 1.5;

    if (keys["ArrowLeft"]) car.angle -= 0.05;
    if (keys["ArrowRight"]) car.angle += 0.05;

    car.x += Math.cos(car.angle) * car.speed;
    car.y += Math.sin(car.angle) * car.speed;

    if (car.x < 0) car.x = 0;
    if (car.y < 0) car.y = 0;
    if (car.x > w) car.x = w;
    if (car.y > h) car.y = h;

    for (let ob of obstacle) {
        if (car.x > ob.x && car.x < ob.x + ob.w &&
            car.y > ob.y && car.y < ob.y + ob.h) {
            alert("Game over!");
            document.location.reload();
        }
    }

    for (let r of rewards) {
        if (!r.collected) {
            let dx = car.x - r.x;
            let dy = car.y - r.y;
            let dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < r.r + 20) {
                r.collected = true;
                score += 10;
            }
        }
    }
}

// Điểm
let score = 0;

function drawScore() {
    ctx.fillStyle = "#fff";
    ctx.font = "20px Arial";
    ctx.fillText("Điểm: " + score, 20, 30);
}

// Loop game
function loop() {
    ctx.clearRect(0, 0, w, h);

    drawObstacles();
    drawRewards();
    drawCar();
    drawScore();

    update();

    requestAnimationFrame(loop);
}

initEntities();
loop();

