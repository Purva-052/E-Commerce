import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { apiReference } from "@scalar/express-api-reference";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import openApiDocument from "./docs/openapi.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("API Running");
});

app.get("/openapi.json", (req, res) => {
  res.json(openApiDocument);
});

app.use(
  "/docs",
  apiReference({
    theme: "default",
    url: "/openapi.json",
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

export default app;
