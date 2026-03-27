import request from "supertest";
import app from "../server.js";
import mongoose from "mongoose";
import Task from "../models/Task.js";

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);
});

afterEach(async () => {
  await Task.deleteMany();
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe("Task API", () => {
  it("should create a task", async () => {
    const res = await request(app)
      .post("/api/tasks")
      .send({ title: "Test Task", description: "Desc" });
    expect(res.statusCode).toBe(201);
    expect(res.body.data.title).toBe("Test Task");
  });

  it("should fail to create task without title", async () => {
    const res = await request(app)
      .post("/api/tasks")
      .send({ description: "No title" });
    expect(res.statusCode).toBe(400);
  });

  it("should get all tasks", async () => {
    await Task.create({ title: "Task 1" });
    const res = await request(app).get("/api/tasks");
    expect(res.statusCode).toBe(200);
    expect(res.body.count).toBe(1);
  });

  it("should mark task as complete", async () => {
    const task = await Task.create({ title: "Complete me" });
    const res = await request(app).patch(`/api/tasks/${task._id}/complete`);
    expect(res.statusCode).toBe(200);
    expect(res.body.data.completed).toBe(true);
  });

  it("should not mark already completed task", async () => {
    const task = await Task.create({ title: "Done", completed: true });
    const res = await request(app).patch(`/api/tasks/${task._id}/complete`);
    expect(res.statusCode).toBe(400);
  });

  it("should delete a task", async () => {
    const task = await Task.create({ title: "Delete me" });
    const res = await request(app).delete(`/api/tasks/${task._id}`);
    expect(res.statusCode).toBe(200);
  });

  it("should get task by id", async () => {
    const task = await Task.create({ title: "Find me" });
    const res = await request(app).get(`/api/tasks/${task._id}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.data._id).toBe(task._id.toString());
  });

  it("should return 404 for non-existent task", async () => {
    const fakeId = new mongoose.Types.ObjectId();
    const res = await request(app).get(`/api/tasks/${fakeId}`);
    expect(res.statusCode).toBe(404);
  });

  it("should update a task", async () => {
    const task = await Task.create({ title: "Old title" });
    const res = await request(app)
      .put(`/api/tasks/${task._id}`)
      .send({ title: "New title" });
    expect(res.statusCode).toBe(200);
    expect(res.body.data.title).toBe("New title");
  });

  it("should not update task with empty title", async () => {
    const task = await Task.create({ title: "Valid" });
    const res = await request(app)
      .put(`/api/tasks/${task._id}`)
      .send({ title: "" });
    expect(res.statusCode).toBe(400);
  });
});
