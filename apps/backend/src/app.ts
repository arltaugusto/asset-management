import "reflect-metadata";
import express, { Response } from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import userRouter from "./routes/userRoutes";
import { AppDataSource } from "./data-source";
import cors from "cors";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(bodyParser.json());
app.use(cors()); // Enables CORS for all origins and routes

app.use("/api/user", userRouter);

AppDataSource.initialize()
  .then(async () => {
    app.listen(PORT, () => {
      console.log("Server is running on http://localhost:" + PORT);
    });
    console.log("Data Source has been initialized!");
  })
  .catch((error) => console.log(error));
app.get("/", (res: Response) => {
  res.send("Hello, World!");
});
