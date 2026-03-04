const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

let users = [];
let otpStore = {};

// Send OTP
app.post("/send-otp", (req, res) => {
    const { contact } = req.body;

    if (!contact) {
        return res.json({ message: "Contact required" });
    }

    const otp = Math.floor(1000 + Math.random() * 9000);
    otpStore[contact] = otp;

    alertInConsole("OTP for " + contact + " is: " + otp);

    res.json({ message: "OTP sent successfully" });
});

// Register
app.post("/register", (req, res) => {
    const { fullname, contact, otp, password } = req.body;

    if (otpStore[contact] != otp) {
        return res.json({ message: "Invalid OTP" });
    }

    users.push({ fullname, contact, password });
    delete otpStore[contact];

    res.json({ message: "Registration successful" });
});

// Login
app.post("/login", (req, res) => {
    const { contact, password } = req.body;

    const user = users.find(
        u => u.contact === contact && u.password === password
    );

    if (!user) {
        return res.json({ message: "Invalid credentials" });
    }

    res.json({ message: "Login successful" });
});

function alertInConsole(msg){
    console.log("================================");
    console.log(msg);
    console.log("================================");
}

app.listen(3000, () => {
    console.log("Open this in browser:");
    console.log("http://localhost:3000/login.html");
});