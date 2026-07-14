const mongoose = require("mongoose");

async function connectDB() {
    try {
        console.log("Connecting...");

        await mongoose.connect(
            "mongodb://hrishithakadthiyar_db_user:kGju0ed2swyEnOL1@ac-3msnukt-shard-00-00.h1ckjlh.mongodb.net:27017,ac-3msnukt-shard-00-01.h1ckjlh.mongodb.net:27017,ac-3msnukt-shard-00-02.h1ckjlh.mongodb.net:27017/portfolio?ssl=true&replicaSet=atlas-4egutu-shard-0&authSource=admin&appName=Cluster0"
        );

        console.log("✅ Connected!");
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

module.exports = connectDB;