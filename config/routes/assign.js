app.put("/api/tasks/:id/assign", async (req, res) => {
    try {
        const { userId } = req.body;

        const task = await Task.findById(req.params.id);
        const before = { ...task.toObject() };

        task.assignee = userId;
        await task.save();

        await AuditLog.create({
            actor: req.user.id,
            action: ACTIONS.ASSIGN_TASK,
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