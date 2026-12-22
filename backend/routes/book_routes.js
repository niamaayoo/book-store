
import express from "express";

import {
    getAllBooks,
    getBookById,
    addBook,
    deleteBook,
    updateBook
} from "../controllers/book_controller.js";

const bookRouter = express.Router();

// GET : récupérer tous les livres
// POST : ajouter un livre
bookRouter.route("/")
    .get(getAllBooks)
    .post(addBook);

// GET : récupérer un livre par ID
// PUT : modifier un livre
// DELETE : supprimer un livre
bookRouter.route("/:id")
    .get(getBookById)
    .put(updateBook)
    .delete(deleteBook);

export default bookRouter;