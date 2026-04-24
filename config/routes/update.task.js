exports.updateStatus = async (req, res) => {
    try {
        const oldTask = await Task.findById(req.params.id);

        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        );

        await AuditLog.create({
            actor: req.user.id,
            action: "STATUS_CHANGED",
            entityId: req.params.id,
            before: oldTask,
            after: updatedTask,
        });

        res.json({ success: true, data: updatedTask });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};