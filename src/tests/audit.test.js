const request = require("supertest");
const app = require("../app");

describe("POST /api/audit", () => {

    test("should reject invalid URL", async () => {

        const response = await request(app)
            .post("/api/audit")
            .send({
                url: "abc"
            });

        expect(response.statusCode).toBe(400);

        expect(response.body.success).toBe(false);

    });

    test("should audit google", async () => {

        const response = await request(app)
            .post("/api/audit")
            .send({
                url: "https://google.com"
            });

        expect(response.statusCode).toBe(200);

        expect(response.body.success).toBe(true);

        expect(response.body.status).toBe(200);

    });

});