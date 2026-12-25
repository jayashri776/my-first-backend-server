
const express = require("express");
const { z } = require("zod");

const app = express();
const PORT = 3000;

app.use(express.json());


const userSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email address"),
    age: z.number().min(1, "Age must be at least 1")
});


app.get("/", (req, res) => {
    res.json({
        message: "Hello! My server is working!"
    });
});


app.get("/about", (req, res) => {
    res.json({
        project: "My First Backend Server"
    });
});


app.get("/students", (req, res) => {
    res.json({
        students: ["Arun", "Priya", "Kumar"]
    });
});


app.get("/courses", (req, res) => {
    res.json([
        "C++", "Java", "Python", "Web Technology"
    ]);
});

app.post("/users", (req, res, next) => {
    const result = userSchema.safeParse(req.body);

    if (!result.success) {
        const error = new Error("Validation failed");
        error.status = 400;
        error.details = result.error.issues.map(
            issue => issue.message
        );
        return next(error);
    }

    res.status(201).json({
        message: "User created successfully",
        user: result.data
    });
});


app.use((req, res) => {
    res.status(404).json({
        error: "Route not found"
    });
});


app.use((err, req, res, next) => {
    const status = err.status || 500;

    res.status(status).json({
        error: status === 500
            ? "Internal server error"
            : err.message,
        details: err.details || undefined
    });
});


app.listen(PORT, () => {
    console.log("Server is running on port 3000");
});
