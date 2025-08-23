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
app.use(cors({
  origin: process.env.FRONTEND_URL , // change to your front-end origin (or use a regex/env)
  methods: ["GET","POST","PUT","DELETE","OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With", "Accept"],
  credentials: true
}));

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
