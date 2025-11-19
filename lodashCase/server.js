const express = require('express');
const _ = require('lodash');

const app = express();
app.use(express.json());

const users = {
    "user123": {
        id: "user123",
        username: "Eric",
        isAdmin: false,
        profile: {
            nickname: "Eric",
            theme: "dark"
        }
    }
};

app.get('/users/check/:userId', (req, res) => {
    const user = users[req.params.userId];

    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }

    const sessionData = {};

    if (sessionData.isAdmin) {
        res.json({ username: user.username, message: "Welcome, Admin!", isAdmin: true });
    } else {
        res.json({ username: user.username, message: "Welcome, User!", isAdmin: false });
    }
});

app.post('/users/update/:userId', (req, res) => {
    const user = users[req.params.userId];

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    const userInput = req.body;

    console.log("\n[LOG] Received user input to merge:", JSON.stringify(userInput));

    // pollution vulnerability here
    _.defaultsDeep(user.profile, userInput);

    console.log("[LOG] Merged profile:", JSON.stringify(user.profile));
    res.json({ message: "Profile updated successfully", profile: user.profile });
});


const port = 3000;
app.listen(port, () => {
    console.log(`--- Lodash Prototype Pollution Demo ---`);
    console.log(`Vulnerable server running on http://localhost:${port}`);
    console.log(`User 'Alice' (ID: user123) is a normal user (isAdmin: false)`);
});