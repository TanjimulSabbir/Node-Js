const Task = require("../models/Task");
const AuditLog = require("../models/AuditLog");

exports.createTask = async (req, res) => {
    try {
        const task = await Task.create(req.body);

        await AuditLog.create({
            actor: req.user.id,
            action: "TASK_CREATED",
            entityId: task._id,
            before: null,
            after: task,
        });

        res.json({ success: true, data: task });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};