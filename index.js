const express = require("express");
const app = express();

app.use(express.json());

let servers = {}; // serverId → playerCount

app.post("/report", (req, res) => {
    const { serverId, currentPlayers } = req.body;

    servers[serverId] = currentPlayers;

    const totalPlayers = Object.values(servers).reduce((a, b) => a + b, 0);

    res.json({ status: "ok", totalPlayers });
});

app.listen(3000, () => console.log("Server running"));