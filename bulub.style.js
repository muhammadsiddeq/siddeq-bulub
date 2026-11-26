let sw = document.querySelector(".switch");
let btn = document.querySelector(".switch .btn");
let body = document.body;
let audio = document.querySelector("#audio");

function toggleBulb() {
    body.classList.toggle("on");

    if (audio && audio.src) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
    }
}

btn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleBulb();
});

sw.addEventListener("click", toggleBulb);