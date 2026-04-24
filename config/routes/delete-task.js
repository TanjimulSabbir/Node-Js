app.delete("/api/tasks/:id", async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        await AuditLog.create({
            actor: req.user.id,
            action: ACTIONS.DELETE_TASK,
            target: task._id,
            targetModel: "Task",
            before: task,
            after: null,
        });

        await task.deleteOne();

        res.json({ message: "Deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});