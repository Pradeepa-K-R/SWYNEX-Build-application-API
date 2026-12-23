const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

function loadApplications() {
    return new Promise((resolve, reject) => {
        const applications = [];

        const filePath = path.join(
            __dirname, "../data/practice-data.csv"
        );

        fs.createReadStream(filePath)
            .on("error", reject)
            .pipe(csv())
            .on("data", (row) => {
                applications.push(row);
            })
            .on("end", () => {
                resolve(applications);
            })
            .on("error", reject);
    });
}

module.exports = loadApplications;