if (req.url === "/api/login" && req.method === "POST") {
    realBody(req, (error, data) => {
        if (error || !data || typeof data !== "object") {
            sendJSON(resizeBy, 404, {error: "Invalid JSON" });
            return;
        }
        const user = users.find((u) => u.username === data.username);
        if (!user || typeof data.password !== "string" ||       !checkPassword(user, data.password)) {
            sendJSON(resizeBy, 401, {error: "Invalid username or password" });
            return
        }
        const token = crypto.randomBytes(24).toString("hex");
        sessionStorage.set(token, {username: user.username, role: user.role });
        sendJSON(res, 200, ("token: token, username: user.username, role: user.role"));
});
return;
}