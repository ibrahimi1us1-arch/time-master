// ===================== عناصر =====================

const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");

const playBtn = document.getElementById("playBtn");
const restartBtn = document.getElementById("restartBtn");

const timeButton = document.getElementById("timeButton");

const timer = document.getElementById("timer");

const stageText = document.getElementById("stageText");
const checkpointText = document.getElementById("checkpointText");

const heartsText = document.getElementById("hearts");
const gemsText = document.getElementById("gems");

const xpFill = document.getElementById("xpFill");
const xpText = document.getElementById("xpText");

const targetTimeText = document.getElementById("targetTime");

const comboText = document.getElementById("comboContainer");

const messageBox = document.getElementById("messageBox");

const heartModal = document.getElementById("heartModal");

const watchAdBtn = document.getElementById("watchAdBtn");
const checkpointBtn = document.getElementById("checkpointBtn");

const spinBtn = document.getElementById("spinBtn");

const shareBtn = document.getElementById("shareBtn");

// ===================== بيانات اللعبة =====================

let stage = 1;
let checkpoint = 1;

let hearts = 3;
let gems = 0;

let combo = 0;

// XP
let xp = 0;
let level = 1;

// الوقت
let running = false;
let startTime = 0;
let elapsed = 0;

// هدف
let targetTime = randomTime();

// ===================== تشغيل اللعبة =====================

playBtn.onclick = () => {
    startScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    updateUI();
};

// ===================== وقت عشوائي =====================

function randomTime(){
    return (Math.random()*8 + 2).toFixed(2);
}

// ===================== دقة حسب المرحلة =====================

function tolerance(){
    if(stage <= 10) return 0.6;
    if(stage <= 20) return 0.45;
    if(stage <= 30) return 0.30;
    if(stage <= 40) return 0.20;
    return 0.12;
}

// ===================== XP =====================

function addXP(amount){

    xp += amount;

    while(xp >= 100){
        xp -= 100;
        level++;
        alert("🔥 Level Up: " + level);
    }

    xpFill.style.width = xp + "%";
    xpText.innerHTML = "Level " + level;
}

// ===================== تحديث الواجهة =====================

function updateUI(){

    heartsText.innerHTML = "❤️".repeat(hearts);

    gemsText.innerHTML = "💎 " + gems;

    stageText.innerHTML = "المرحلة " + stage + " / 50";

    checkpointText.innerHTML = "Checkpoint: " + checkpoint;

    targetTimeText.innerHTML = targetTime + " ثانية";

    comboText.innerHTML = "🔥 Combo x" + combo;

    updateMode();
}

// ===================== نظام عرض الوقت =====================

function updateMode(){

    timer.className = "";

    if(stage <= 10){
        timer.dataset.mode = "s";
    }
    else if(stage <= 20){
        timer.dataset.mode = "d1";
    }
    else if(stage <= 30){
        timer.dataset.mode = "d2";
    }
    else if(stage <= 40){
        timer.dataset.mode = "hidden_int";
    }
    else{
        timer.dataset.mode = "hidden_float";
    }
}

// ===================== بدء الجولة =====================

timeButton.onclick = () => {

    if(!running){
        startRound();
    }else{
        stopRound();
    }
};

// ===================== تشغيل الوقت =====================

function startRound(){

    running = true;
    timeButton.innerHTML = "STOP";

    startTime = performance.now();

    requestAnimationFrame(loop);
}

// ===================== loop دقيق =====================

function loop(){

    if(!running) return;

    elapsed = (performance.now() - startTime) / 1000;

    let mode = timer.dataset.mode;

    if(mode === "s"){
        timer.innerHTML = Math.floor(elapsed);
    }
    else if(mode === "d1"){
        timer.innerHTML = elapsed.toFixed(1);
    }
    else if(mode === "d2"){
        timer.innerHTML = elapsed.toFixed(2);
    }
    else if(mode === "hidden_int"){
        timer.innerHTML = "●";
    }
    else{
        timer.innerHTML = "●●";
    }

    requestAnimationFrame(loop);
}

// ===================== إيقاف الجولة =====================

function stopRound(){

    running = false;

    timeButton.innerHTML = "START";

    let mode = timer.dataset.mode;

    let userTime;

    let target = parseFloat(targetTime);

    // ===================== تطابق حسب الخانة =====================

    if(mode === "s"){
        userTime = Math.floor(elapsed);
        target = Math.floor(target);
    }
    else if(mode === "d1"){
        userTime = parseFloat(elapsed.toFixed(1));
        target = parseFloat(target.toFixed(1));
    }
    else if(mode === "d2"){
        userTime = parseFloat(elapsed.toFixed(2));
        target = parseFloat(target.toFixed(2));
    }
    else if(mode === "hidden_int"){
        userTime = Math.floor(elapsed);
    }
    else{
        userTime = parseFloat(elapsed.toFixed(1));
    }

    let diff = Math.abs(userTime - target);

    if(diff <= tolerance()){
        win();
    }else{
        lose();
    }
}

// ===================== فوز =====================

function win(){

    combo++;

    gems += 5 + combo;

    addXP(10);

    messageBox.innerHTML = "✅ PERFECT";

    stage++;

    if(stage % 10 === 1){
        checkpoint = stage;
        showBoss();
    }

    if(stage > 50){
        winGame();
        return;
    }

    targetTime = randomTime();

    updateUI();
}

// ===================== خسارة =====================

function lose(){

    combo = 0;
    hearts--;

    messageBox.innerHTML = "❌ خطأ";

    if(hearts <= 0){
        heartModal.classList.remove("hidden");
    }

    updateUI();
}

// ===================== إعلان =====================

watchAdBtn.onclick = () => {
    alert("🎥 إعلان");
    hearts = 3;
    heartModal.classList.add("hidden");
    updateUI();
};

// ===================== Checkpoint =====================

checkpointBtn.onclick = () => {

    stage = checkpoint;
    hearts = 3;
    combo = 0;

    targetTime = randomTime();

    heartModal.classList.add("hidden");

    updateUI();
};

// ===================== Boss =====================

function showBoss(){

    const boss = document.getElementById("bossStagePopup");

    boss.style.display = "block";

    setTimeout(()=>{
        boss.style.display = "none";
    },2000);
}

// ===================== نهاية اللعبة =====================

function winGame(){

    gameScreen.classList.add("hidden");

    document.getElementById("winScreen")
    .classList.remove("hidden");
}

// ===================== مشاركة =====================

shareBtn.onclick = () => {

    const text =
    "🔥 وصلت المرحلة " + stage + " في Time Master";

    if(navigator.share){
        navigator.share({
            title:"Time Master",
            text:text,
            url:location.href
        });
    }else{
        navigator.clipboard.writeText(text);
        alert("📋 تم النسخ");
    }
};

// ===================== Lucky Spin =====================

spinBtn.onclick = () => {

    let last = localStorage.getItem("spin");
    let now = Date.now();

    if(last && now - last < 86400000){
        alert("⏳ انتظر 24 ساعة");
        return;
    }

    let rewards = [50,100,200,500];

    let reward = rewards[Math.floor(Math.random()*rewards.length)];

    gems += reward;

    localStorage.setItem("spin", now);

    alert("🎰 ربحت " + reward);

    updateUI();
};

// ===================== أول تشغيل =====================

updateUI();