const mongoose = require("mongoose");

const auditLogSchema = new mongoose.Schema(
    {
        actor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        action: {
            type: String,
            enum: [
                "TASK_CREATED",
                "TASK_UPDATED",
                "TASK_DELETED",
                "STATUS_CHANGED",
                "ASSIGNED",
            ],
            required: true,
        },

        entityType: {
            type: String,
            default: "TASK",
        },

        entityId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
        },

        before: Object,
        after: Object,

        metadata: String,
    },
    { timestamps: true }
);

module.exports = mongoose.model("AuditLog", auditLogSchema);