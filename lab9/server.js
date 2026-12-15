const express = require("express");
const mongoose = require("mongoose");
const Book = require("./books");

const app = express();
const PORT = 8000;
const uri = "mongodb+srv://ziadamr10_db_user:Vc1Uu1Kz3ykIJzDP@cluster0.3kpmvti.mongodb.net/bookstore";

app.use(express.json());

const databaseConnect = async () => {
    try {
        await mongoose.connect(uri);
        console.log("Connected successfully");
    } catch (error) {
        console.log(error);
    }
};
app.get("/books", async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get("/books/:id", async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }
        return res.json(book);
    } catch (error) {
        return res.status(400).json({ error: "Invalid ID format" });
    }
});

app.post("/books", async (req, res) => {
    try {
        const { name, title } = req.body;
        const newBook = await Book.create({ name, title });
        return res.status(201).json(newBook);
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
});

app.delete("/books/:id", async (req, res) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(req.params.id);
        if (!deletedBook) {
            return res.status(404).json({ message: "Book not found" });
        }
        return res.status(200).json({ message: "Book deleted", deletedBook });
    } catch (error) {
        return res.status(400).json({ error: "Invalid ID format" });
    }
});

databaseConnect();
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});