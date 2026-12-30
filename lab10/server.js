const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

const databaseConnect = async () => {
    if (!MONGO_URI) {
        console.log("MONGO_URI is not set, starting without a database");
        return;
    }
    try {
        await mongoose.connect(MONGO_URI);
        console.log("Connected to MongoDB");
    } catch (error) {
        console.log("MongoDB connection failed:", error.message);
    }
};

databaseConnect();
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
