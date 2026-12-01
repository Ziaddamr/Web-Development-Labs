const express = require("express");
const app = express();
const PORT = 8000;


let books = [
    { id: 1, name: "AOT", author: "Ziad" },
    { id: 2, name: "Demon slayer", author: "Seif" },
    { id: 3, name: "One piece", author: "Youssef" },
]
let nextId = 4;

app.get("/books", (req, res) => {
    res.json(books);
})
app.get("/books/:id", (req, res) => {
    const id = Number(req.params.id);
    const book = books.find((p) => { p.id === id; })
    if (!book) {
        return res.status(404);
    }
    return res.json(book);
})

app.post("/books", (req, res) => {
    const title = req.body.title;
    const author = req.body.author;
    const book = { id: nextId++, title: title, author: author };
    books.push(book);
})

app.delete("/books/:id", (req, res) => {
    const id = req.params.id;
    const index = books.findIndex((p) => p.id === id);

    if (index === -1) {
        return res.status(404);
    }
    books = books.splice(index, 1);
    return res.statusCode(201);
}
)

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});