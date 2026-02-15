const fs = require("fs")

const logMessage = (message) => {
    fs.appendFile("log.txt", message + "/n", (err) => {
        if (err) {
            console.log("error writting to file");
        }
    });
};

module.exports = logMessage;