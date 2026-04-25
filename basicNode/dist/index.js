"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express = require("express");
const app = express();
const port = 3000;
app.listen(port, () => {
    console.log("runing on port 3000");
});
app.get('/', (req, res) => {
    res.send("Helool from backend");
});
//# sourceMappingURL=index.js.map