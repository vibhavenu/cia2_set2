function checkTimeLeftCallback(seconds, callback) {
    setTimeout(() => {
        callback(seconds);
    }, 1000);
}
checkTimeLeftCallback(5, (remaining) => {
    console.log("Time remaining:", remaining, "seconds");
});