require("dotenv").config();

const express = require("express");
const { z } = require("zod");
const knexConfig = require("./knexfile");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const authenticateToken = require("./authMiddleware");

const db = require("knex")(knexConfig.development);

const app = express();
const PORT = 3000;

app.use(express.json());
app.post("/register", async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                error: "All fields are required"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                error: "Password must be at least 8 characters"
            });
        }

        const existingUser = await db("users")
            .where({ email })
            .first();

        if (existingUser) {
            return res.status(409).json({
                error: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await db("users").insert({
            name,
            email,
            password: hashedPassword
        });

        return res.status(201).json({
            message: "User registered successfully"
        });

    } catch (err) {
        next(err);
    }
});
app.post("/login", async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                error: "Email and password are required"
            });
        }

        const user = await db("users")
            .where({ email })
            .first();

        if (!user) {
            return res.status(401).json({
                error: "Invalid email or password"
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                error: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        return res.status(200).json({
            message: "Login successful",
            token
        });

    } catch (err) {
        next(err);
    }
});
app.post("/tasks", authenticateToken, async (req, res, next) => {
    try {
        const { title, description } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                error: "Task title is required"
            });
        }

        const [id] = await db("tasks").insert({
            title: title.trim(),
            description: description || "",
            user_id: req.user.id
        });

        const task = await db("tasks")
            .where({ id, user_id: req.user.id })
            .first();

        res.status(201).json({
            message: "Task created successfully",
            task
        });

    } catch (err) {
        next(err);
    }
});

app.get("/tasks", authenticateToken, async (req, res, next) => {
    try {
        const tasks = await db("tasks")
            .where({ user_id: req.user.id })
            .select("*");

        res.status(200).json({
            tasks
        });

    } catch (err) {
        next(err);
    }
});

app.put("/tasks/:id", authenticateToken, async (req, res, next) => {
    try {
        const { title, description, completed } = req.body;

        const task = await db("tasks")
            .where({
                id: req.params.id,
                user_id: req.user.id
            })
            .first();

        if (!task) {
            return res.status(404).json({
                error: "Task not found"
            });
        }

        await db("tasks")
            .where({
                id: req.params.id,
                user_id: req.user.id
            })
            .update({
                ...(title !== undefined && { title }),
                ...(description !== undefined && { description }),
                ...(completed !== undefined && { completed }),
                updated_at: db.fn.now()
            });

        res.status(200).json({
            message: "Task updated successfully"
        });

    } catch (err) {
        next(err);
    }
});

app.delete("/tasks/:id", authenticateToken, async (req, res, next) => {
    try {
        const task = await db("tasks")
            .where({
                id: req.params.id,
                user_id: req.user.id
            })
            .first();

        if (!task) {
            return res.status(404).json({ error: "Task not found" });
        }

        await db("tasks")
            .where({
                id: req.params.id,
                user_id: req.user.id
            })
            .del();

        res.status(200).json({
            message: "Task deleted successfully"
        });
    } catch (err) {
        next(err);
    }
});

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


app.get("/students", async (req, res, next) => {
    try {
        const students = await db("students").select("*");

        res.json({
            students: students
        });
    } catch (err) {
        next(err);
    }
});


app.get("/courses", (req, res) => {
    res.json([
        "C++", "Java", "Python", "Web Technology"
    ]);
});
const studentSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email address"),
    age: z.number().min(1, "Age must be at least 1")
});

app.post("/students", async (req, res, next) => {
    try {
        const result = studentSchema.safeParse(req.body);

        if (!result.success) {
            const error = new Error("Validation failed");
            error.status = 400;
            error.details = result.error.issues.map(
                issue => issue.message
            );
            return next(error);
        }

        const [id] = await db("students").insert(result.data);

        const student = await db("students")
            .where({ id })
            .first();

        res.status(201).json({
            message: "Student added successfully",
            student
        });

    } catch (err) {
        next(err);
    }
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


if (require.main === module) {
    app.listen(PORT, () => {
        console.log("Server is running on port 3000");
    });
}

module.exports = { app, db };
