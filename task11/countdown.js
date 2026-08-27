function checkTimeLeftPromise(seconds) {
    return new Promise((resolve, reject) => {
        if (seconds < 0) {
            reject("Invalid countdown value");
            return;
        }
        setTimeout(() => {
            resolve(seconds);
        }, 1000);
    });
}
async function runCountdownAsync(seconds) {
    try {
        const remaining = await checkTimeLeftPromise(seconds);
        console.log("Time remaining:", remaining, "seconds");
    } catch (error) {
        console.log("Error:", error);
    }
}
// Invalid negative duration to demonstrate catch
runCountdownAsync(5);