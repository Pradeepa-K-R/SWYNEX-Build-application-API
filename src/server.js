const express = require("express");
const loadApplications = require("./dataLoader");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || (process.env.PORT ? "0.0.0.0" : "127.0.0.1");

let applications = [];
let datasetReady;
function ensureDataset() {
    if (!datasetReady) datasetReady = loadApplications().then(rows => { applications = rows; }).catch(error => { datasetReady = undefined; throw error; });
    return datasetReady;
}


app.use(express.json());
app.use(async (req, res, next) => {
    res.set("Cache-Control", "no-store");
    try { await ensureDataset(); next(); }
    catch { res.status(503).json({ success: false, message: "Practice dataset unavailable" }); }
});

// Health check
app.get("/", (req, res) => {
    res.status(200).json({
        project: "Recruitment Portal",
        task: "Task 2 - Build Application API",
        status: "Server is running successfully",
        totalApplications: applications.length
    });
});

// GET API - List all applications
app.get("/api/applications", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Applications retrieved successfully",
        total: applications.length,
        data: applications
    });
});

// Load dataset and start server
async function startServer() {
    try {
        await ensureDataset();

        console.log(`${applications.length} applications loaded successfully`);

        app.listen(PORT, HOST, () => {
            console.log(`Server running at http://${HOST}:${PORT}`);
        });
    } catch (error) {
        console.error("Dataset loading failed:", error.message);
        process.exitCode = 1;
    }
}



// POST API - Create application
app.post("/api/applications", (req, res) => {
    const {
        application_id,
        role,
        status,
        submitted_date,
        reviewer_role
    } = req.body || {};

    // Required field validation
    const fields = [
        application_id,
        role,
        status,
        submitted_date,
        reviewer_role
    ];

    if (fields.some(value =>
        typeof value !== "string" || !value.trim()
    )) {
        return res.status(400).json({
            success: false,
            message: "All five fields are required"
        });
    }

    // Application ID validation
    if (!/^APPLICATION-[0-9]{4}$/.test(application_id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid application ID format"
        });
    }

    // Duplicate ID validation
    if (applications.some(
        item => item.application_id === application_id
    )) {
        return res.status(409).json({
            success: false,
            message: "Application ID already exists"
        });
    }

    // Role validation
    if (!["owner", "agent", "requester"].includes(role)) {
        return res.status(400).json({
            success: false,
            message: "Invalid role"
        });
    }

    // Initial status validation
    if (status !== "open") {
        return res.status(400).json({
            success: false,
            message: "New application status must be open"
        });
    }

    // Reviewer role validation
    if (!["recruiter", "viewer"].includes(reviewer_role)) {
        return res.status(400).json({
            success: false,
            message: "Invalid reviewer role"
        });
    }

    if (process.env.VERCEL && !/^(?:\d{4}-\d{2}-\d{2}|DATE_PLACEHOLDER)$/.test(submitted_date)) {
        return res.status(400).json({ success: false, message: "Demo: use a fictional ISO date" });
    }

    const newApplication = {
        application_id,
        role,
        status,
        submitted_date,
        reviewer_role
    };

    applications.push(newApplication);

    return res.status(201).json({
        success: true,
        message: "Application created successfully",
        data: newApplication
    });
});

// PATCH API - Update application status
app.patch("/api/applications/:id/status", (req, res) => {
    const id = req.params.id;
    const { acting_role, status } = req.body || {};

    // Required input validation
    if (!acting_role || !status) {
        return res.status(400).json({
            success: false,
            message: "Acting role and status are required"
        });
    }

    // Acting role validation
    if (!["candidate", "recruiter", "viewer"].includes(acting_role)) {
        return res.status(400).json({
            success: false,
            message: "Invalid acting role"
        });
    }

    // Status validation
    if (!["open", "pending", "closed"].includes(status)) {
        return res.status(400).json({
            success: false,
            message: "Invalid status"
        });
    }

    // Find application
    const application = applications.find(
        item => item.application_id === id
    );

    if (!application) {
        return res.status(404).json({
            success: false,
            message: "Application not found"
        });
    }

    // Viewer permission
    if (acting_role === "viewer") {
        return res.status(403).json({
            success: false,
            message: "Viewer cannot update application status"
        });
    }

    // Recruiter permission
    if (
        acting_role === "recruiter" &&
        application.reviewer_role !== "recruiter"
    ) {
        return res.status(403).json({
            success: false,
            message: "Unauthorized reviewer"
        });
    }

    // Validate workflow transition
    const validTransition =
        (
            acting_role === "candidate" &&
            application.status === "open" &&
            status === "pending"
        ) ||
        (
            acting_role === "recruiter" &&
            application.status === "pending" &&
            status === "closed"
        );

    if (!validTransition) {
        return res.status(400).json({
            success: false,
            message: "Invalid status transition"
        });
    }

    // Update application status
    const previousStatus = application.status;
    application.status = status;

    return res.status(200).json({
        success: true,
        message: "Application status updated successfully",
        previous_status: previousStatus,
        data: application
    });
});


if (require.main === module) startServer();
module.exports = app;
