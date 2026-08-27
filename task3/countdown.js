let seconds = 5;

const timer = setInterval(() => {
    console.log(seconds);

    seconds--;

    if (seconds < 0) {
        clearInterval(timer);
        console.log("Time's up!");
    }
}, 1000);