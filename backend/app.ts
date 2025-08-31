import express, { Express, Request, Response } from "express";

const app: Express = express();

app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.send({ message: "Hello World" });
});

export default app;
