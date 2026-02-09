let clock = document.getElementById('clock');

function updateClock() {
    let d = new Date();
    let h = String(d.getHours()).padStart(2,"0");
    let m = String(d.getMinutes()).padStart(2,"0");
    let s = String(d.getSeconds()).padStart(2,"0");
    console.log(d);

    clock.textContent = `${h}:${m}:${s}`;
};

updateClock();

setInterval(updateClock, 1000);