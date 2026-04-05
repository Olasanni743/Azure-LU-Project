import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());
app.use(express.static("public")); // serve frontend

// Your Language Studio endpoint and API key
const endpoint = "https://retail-chatbot-task6d.cognitiveservices.azure.com/language/:query-knowledgebases?projectName=RetailBot&deploymentName=production&api-version=2021-10-01";
const apiKey = process.env.LANGUAGE_KEY

app.post("/ask", async (req, res) => {
    const question = req.body.question;

    try {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Ocp-Apim-Subscription-Key": apiKey
            },
            body: JSON.stringify({ question, top: 1 }) // top 1 answer only
        });

        const data = await response.json();

        if (data.answers && data.answers.length > 0) {
            // Return only the answer text
            res.json({ answer: data.answers[0].answer });
        } else {
            res.json({ answer: "Sorry, I don't have an answer for that." });
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ answer: "Error contacting Q&A service." });
    }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));