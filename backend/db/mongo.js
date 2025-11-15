import mongoose from "mongoose";

const URI = "mongodb://localhost:27017/testingDatabase";

async function connectMongo() {
    try {
        await mongoose.connect(URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });

        console.log("Mongoose connected");
    } catch (err) {
        console.error("Mongoose connection error:", err);
        throw err;
    }
}

export { connectMongo };
