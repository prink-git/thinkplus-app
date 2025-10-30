let timerInterval;
let timeLeft = 25*60; // seconds
const timerDisplay = document.getElementById('timer-display');
const sand = document.querySelector('.sand');
const quoteEl = document.getElementById('quote');
const themeToggleBtn = document.getElementById('theme-toggle');

function updateHourglass() {
    sand.style.height = (timeLeft / 1500 * 100) + "%";
}

function updateTimerDisplay() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    timerDisplay.innerText = `${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;
}

function startTimer(duration=25*60, type='focus') {
    clearInterval(timerInterval);
    timeLeft = duration;
    updateHourglass();
    updateTimerDisplay();
    sand.style.animation = `sandflow ${duration}s linear infinite`;

    timerInterval = setInterval(() => {
        timeLeft--;
        updateHourglass();
        updateTimerDisplay();
        if(timeLeft <= 0){
            clearInterval(timerInterval);
            fetch('/save_session', {
                method:'POST',
                headers:{'Content-Type':'application/json'},
                body: JSON.stringify({session_type:type, duration: duration/60})
            });
            alert(type==='focus'?'Focus session completed!':'Break finished!');
            startTimer(duration, type); // restart automatically
        }
    },1000);
}

function startFocus(){ startTimer(25*60, 'focus'); }
function startShortBreak(){ startTimer(5*60, 'short_break'); }
function startLongBreak(){ startTimer(15*60, 'long_break'); }

async function fetchQuote(){
    try{
        let res = await fetch('/quote');
        let data = await res.json();
        quoteEl.innerText = data.quote;
    }catch{
        quoteEl.innerText = "Stay focused!";
    }
}

themeToggleBtn.addEventListener('click', async ()=>{
    document.body.classList.toggle('dark-mode');
    let theme = document.body.classList.contains('dark-mode') ? 'dark':'light';
    await fetch('/toggle_theme',{method:'POST',headers:{'Content-Type':'application/json'},body: JSON.stringify({theme})});
});

async function getTheme(){
    let res = await fetch('/get_theme');
    let data = await res.json();
    if(data.theme==='dark') document.body.classList.add('dark-mode');
}

window.onload = ()=>{
    fetchQuote();
    getTheme();
    startFocus();
}
