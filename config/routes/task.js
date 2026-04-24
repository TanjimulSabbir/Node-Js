import { ACTIONS } from "./constants";

app.post("/api/tasks", async (req, res) => {
    try {
        const task = await Task.create(req.body);

        // Audit log
        await AuditLog.create({
            actor: req.user?.id,
            action: ACTIONS.CREATE_TASK,
            target: task._id,
            targetModel: "Task",
            before: null,
            after: task,
        });

        res.status(201).json(task);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});