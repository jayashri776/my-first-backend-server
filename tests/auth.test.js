const request = require("supertest");
const jwt = require("jsonwebtoken");
const { app } = require("../server");

describe("API Basic Tests", () => {

    test("GET / should return success message", async () => {
        const response = await request(app).get("/");

        expect(response.status).toBe(200);
        expect(response.body.message).toBe(
            "Hello! My server is working!"
        );
    });

    test("GET /about should return project name", async () => {
        const response = await request(app).get("/about");

        expect(response.status).toBe(200);
        expect(response.body.project).toBe(
            "My First Backend Server"
        );
    });

    test("Unknown route should return 404", async () => {
        const response = await request(app).get("/unknown");

        expect(response.status).toBe(404);
        expect(response.body.error).toBe("Route not found");
    });

});
describe("Authentication Tests", () => {

    const testEmail = `jestuser${Date.now()}@example.com`;
    const testPassword = "TestPassword123";

    test("GET /tasks should reject requests without a token", async () => {
        const response = await request(app).get("/tasks");
        expect(response.status).toBe(401);
    });

    test("GET /tasks should reject an invalid token", async () => {
        const response = await request(app)
            .get("/tasks")
            .set("Authorization", "Bearer invalidtoken123");

        expect(response.status).toBe(403);
    });

    test("GET /tasks should accept a valid token", async () => {
        const token = jwt.sign(
            { id: 1 },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        const response = await request(app)
            .get("/tasks")
            .set("Authorization", `Bearer ${token}`);

        expect(response.status).toBe(200);
    });

    test("POST /register should create a new user", async () => {
        const response = await request(app)
            .post("/register")
            .send({
                name: "Jest Test User",
                email: testEmail,
                password: testPassword
            });

        expect(response.status).toBe(201);
    });

    test("POST /login should login with correct details", async () => {
        const response = await request(app)
            .post("/login")
            .send({
                email: testEmail,
                password: testPassword
            });

        expect(response.status).toBe(200);
        expect(response.body.token).toBeDefined();
    });

    test("POST /register should reject duplicate email", async () => {
        const response = await request(app)
            .post("/register")
            .send({
                name: "Jest Test User",
                email: testEmail,
                password: testPassword
            });

        expect(response.status).toBe(409);
    });

});

afterAll(async () => {
    await require("../server").db.destroy();
});