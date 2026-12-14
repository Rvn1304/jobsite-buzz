/* global require, process */
const fs = require('fs');
// distinct path
const src = "C:\\Users\\vivek\\.gemini\\antigravity\\brain\\449fd72d-986b-48fe-92db-443355588c09\\mangools_banner_1769430710963.png";
const dest = "c:\\Antigravity\\public\\mangools_banner.png";

try {
    fs.copyFileSync(src, dest);
    console.log("Image copied successfully to " + dest);
} catch (err) {
    console.error("Error copying file:", err);
    process.exit(1);
}
