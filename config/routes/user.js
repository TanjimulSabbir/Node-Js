app.post("/api/users", async (req, res) => {
    try {
        const user = await User.create(req.body);

        res.status(201).json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});