import mongoose from "mongoose"
import "dotenv/config"
const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is not defined in the environment.")
    }
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 15000,
    })

    console.log(
      `\x1b[42m\x1b[30mMongoDB Connected: ${conn.connection.host}\x1b[0m`,
    )
    console.log(`\x1b[42m\x1b[30mDB_NAME:${conn.connection.name}\x1b[0m`)
  } catch (error) {
    console.error(`Error: ${error.message}`)
    // process.exit(1) // Exit process with failure
    setTimeout(connectDB, 5000)
  }
}

mongoose.connection.on("error", (err) => {
  // \x1b[41m = Red Background, \x1b[37m = White Text, \x1b[0m = Reset
  console.error(
    `\x1b[41m\x1b[37mRuntime MongoDB Error:\x1b[0m \x1b[31m${err}\x1b[0m`,
  )
})

mongoose.connection.on("disconnected", () => {
  // \x1b[43m = Yellow Background, \x1b[30m = Black Text, \x1b[0m = Reset
  console.warn(
    `\x1b[43m\x1b[30mMongoDB disconnected!\x1b[0m \x1b[33mMongoose will try to reconnect automatically.\x1b[0m`,
  )
})

export function MongoDbConnectionErrorsMiddleWare(req, res, next) {
  const state = mongoose.connection.readyState
  // 1 = connected, 2 = connecting
  if (state !== 1) {
    return res.status(503).json({
      status: "fail",
      message:
        state === 2
          ? "Database is currently connecting. Please try again in a moment."
          : "Database Connection Error: Server is unreachable.",
      code: 503,
    })
  }
  next()
}

export default connectDB
