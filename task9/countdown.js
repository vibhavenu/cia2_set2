let remaining = 5;
const timer = setInterval(() => {
    console.log("Remaining:", remaining);
    if (remaining === 0) {
        clearInterval(timer);
        setTimeout(() => {
            console.log("Time's up!");
        }, 0);
        return;
    }
    remaining--;
}, 1000);