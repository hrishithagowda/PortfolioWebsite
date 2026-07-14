const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const Contact = require("./models/Contact");
const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
    res.send("Backend is running");
});
app.post("/contact", async (req, res) => {
    try {
        const { name, email, message } = req.body;

        await Contact.create({
            name,
            email,
            message,
        });

        res.send("Message saved successfully!");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error saving message.");
    }
});
app.get("/messages", async (req, res) => {
    try {
        const messages = await Contact.find();

        res.json(messages);
    } catch (err) {
        console.error(err);
        res.status(500).send("Error fetching messages.");
    }
});
app.delete("/messages/:id", async (req, res) => {
    try {
        await Contact.findByIdAndDelete(req.params.id);
        res.send("Message deleted successfully!");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error deleting message.");
    }
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});