const express = require('express');
const app = express();
app.use("/", (req, res, next) => {
    const result=`Method: ${req.method}, URL: ${req.url}, Time: ${new Date().toISOString()}`
    res.end(result)
})

app.listen(7777)
