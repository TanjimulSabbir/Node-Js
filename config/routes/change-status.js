app.patch("/api/tasks/:id/status", async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        const before = { ...task.toObject() };

        task.status = req.body.status;
        await task.save();

        await AuditLog.create({
            actor: req.user.id,
            action: ACTIONS.STATUS_CHANGE,
            target: task._id,
            targetModel: "Task",
            before,
            after: task,
        });

        res.json(task);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});