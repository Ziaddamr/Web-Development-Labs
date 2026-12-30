const express = require("express");
const Book = require("./books");

const app = express();

app.use(express.json());

app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
});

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

module.exports = app;
