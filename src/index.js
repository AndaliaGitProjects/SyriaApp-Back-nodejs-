import express from "express"
import "dotenv/config"
import morgan from "morgan"
import cors from "cors"
import connectDB, {
  MongoDbConnectionErrorsMiddleWare,
} from "./config/dataBaseConnection.js"
import mongoose from "mongoose"
import { clerkMiddleware } from "@clerk/express"

const PORT = process.env.PORT || 4000
const FRONTEND_URL = process.env.FRONTEND_URL

const app = express()

//3D PARTY MIDDLEWARE

//CLERK AUTH MIDDLEWARE
app.use(clerkMiddleware())

//GLOBAL MIDDLEWARE
app.use(express.json())
app.use(
  cors({ origin: FRONTEND_URL, credentials: true, optionsSuccessStatus: 200 }),
)
if (process.env.NODE_ENV === "DEVELOPMENT") app.use(morgan("dev"))

//MONGOOSE DB CONNECTION MIDDLEWARE
mongoose.set("bufferCommands", false)
app.use(MongoDbConnectionErrorsMiddleWare)

//test server health
app.get("/health", (req, res) => {
  res.status(200).json({
    message: "Server is Running OK",
  })
})

const environment = process.env.NODE_ENV || "development"

if (environment === "production") {
  console.log("Running in PRODUCTION mode.")
  // Enable production databases, strict error handling, caching, etc.
} else {
  console.log("Running in DEVELOPMENT mode.")
  // Enable detailed logging, hot reloading, verbose stack traces, etc.
}
app.listen(PORT, () => {
  connectDB()
  console.log(`Server is Running on Port:${PORT}`)
})
