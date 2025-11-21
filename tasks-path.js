const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, "data", "tasks.json");

if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, '[]');
}

module.exports = filePath;