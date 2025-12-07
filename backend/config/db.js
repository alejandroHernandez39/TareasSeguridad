import mongoose from "mongoose";

export default function connectDB() {
  mongoose.connect("mongodb://localhost:27017/securetasks")
    .then(() => console.log("MongoDB conectado"))
    .catch(err => console.error(err));
}
