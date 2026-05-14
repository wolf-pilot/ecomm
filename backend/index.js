import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import connectDB from "./config/dbConnect.js";
import userRoutes from "./src/routes/userRoutes.js";
import cookieParser from "cookie-parser";


const app = express();
app.use(
  cors({
    origin: process.env.FRONTEND_URI,
    credentials: true,
  })
);

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(cookieParser());


const PORT = process.env.PORT || 8080;

connectDB().then(() => {
  console.log("Connected to MongoDB");
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    
    //Api endpoints 
    app.use("/api", userRoutes);
    
  });
});
