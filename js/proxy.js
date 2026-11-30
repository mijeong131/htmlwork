//npm init -y
//npm install express
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
    origin: "http://127.0.0.1:5500"
}));

app.use(express.json());

app.post("/api/chat", async (req, res) => {
    try {
        const APIKEY = req.get("Authorization");
        console.log(APIKEY);

        const response = await fetch(
            "https://api.exaone.ai/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    // "Authorization": `Bearer sk-MoA_06SwaSw33ElB_Q0XW_EZcPDeGh7sci1VE1Z8QiE`,
                    "Authorization": `${APIKEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(req.body)
            }
        );

        const data = await response.json();

        res.status(response.status).json(data);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: "EXAONE API 호출 실패"
        });
    }
});

app.listen(3000, () => {
    console.log("Server running at http://127.0.0.1:3000");
});