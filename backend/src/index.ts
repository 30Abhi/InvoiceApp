// src/server.ts
import express from "express";
import "dotenv/config";
import bodyParser from "body-parser";
import requestsRouter from "./routes/routes";
import dbConnect from "./config/connectDB";
import dotenv from "dotenv"
import cors from "cors";

dotenv.config();

const app = express();
app.use(bodyParser.json());
app.use(cors({ origin: true, credentials: true }));

app.get("/", (req, res) => {
  res.send("Hello! The InvoiceApp server is running correctly.");
});
app.get("/test", (req, res) => {
  res.send("test");
});


app.use("/api/requests", requestsRouter);


const port = process.env.PORT ?? 4000;
app.listen(port, () => { 
    dbConnect();
    console.log(`Listening ${port}`) 

});
