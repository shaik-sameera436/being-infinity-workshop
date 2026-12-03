const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.static("Frontend"));
app.listen(PORT, function(){
    console.log("server is running on : http://localhost:" + PORT);
})