const seconds = parseInt(process.argv[2]);
console.log("Countdown:", seconds, "seconds");
let remaining = seconds;
const timer = setInterval(() => {
    console.log(remaining);
    remaining--;
    if (remaining < 0) {
        clearInterval(timer);
        console.log("Time's up!");
    }
}, 1000);
process.stdin.setEncoding("utf8");
process.stdin.on("data", (input) => {
    if (input.trim().toLowerCase() === "cancel") {
        clearInterval(timer);
        console.log("Countdown cancelled.");
        process.exit();
    }
});