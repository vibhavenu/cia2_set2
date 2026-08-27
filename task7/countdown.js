let remaining = 5;
const timer = setInterval(() => {
    console.log("Remaining:", remaining);
    if (remaining = 0) {
        clearInterval(timer);
        console.log("Time's up!");
        return;
    }
    remaining--;
}, 1000);