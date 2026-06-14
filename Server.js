const express = require("express");

const app = express();
app.use(express.json());

app.post("/dynamic-delivery", (req, res) => {
    console.log("Order ontvangen:", req.body);

    res.type("text/plain");
    res.send("OK");
});

app.get("/", (req, res) => {
    res.send("Webhook werkt");
});

app.listen(process.env.PORT || 3000);
