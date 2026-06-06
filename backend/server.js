require("dotenv").config();
const connectDB = require("./config/db");
const express = require("express");
const cors = require("cors");
const chatRoutes = require("./routes/chatRoutes");
const authRoutes = require("./routes/authRoutes");



const app = express();
connectDB();


app.use(cors());
app.use(express.json());
app.use("/api/chat", chatRoutes);
app.use("/api/auth", authRoutes);


app.get("/", (req, res) => {
    res.send("Chatbot Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server Running On Port ${PORT}`);
});