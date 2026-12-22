
import Book from "../models/Book.js";

function isInvalidBookInput(error) {
    return error.name === "ValidationError" || error.name === "CastError";
}

// 1. READ : récupérer tous les livres
export async function getAllBooks(req, resp) {
    try {
        const books = await Book.find();
        resp.json(books);
    } catch (error) {
        resp.status(500).json({
            message: "Erreur interne du serveur"
        });
    }
}

// 2. READ : récupérer un livre par ID
export async function getBookById(req, resp) {
    try {
        const id = req.params.id;

        const book = await Book.findById(id);

        if (!book) {
            return resp.status(404).json({
                message: "Livre introuvable"
            });
        }

        resp.json(book);

    } catch (error) {
        if (error.name === "CastError") {
            return resp.status(400).json({
                message: "Identifiant invalide"
            });
        }

        resp.status(500).json({
            message: "Erreur interne du serveur"
        });
    }
}

// 3. CREATE : ajouter un livre
export async function addBook(req, resp) {
    try {
        const book = await Book.create(req.body);

        resp.status(201).json(book);

    } catch (error) {
        if (isInvalidBookInput(error)) {
            return resp.status(400).json({
                message: error.message
            });
        }

        resp.status(500).json({
            message: "Erreur interne du serveur"
        });
    }
}

// 4. DELETE : supprimer un livre
export async function deleteBook(req, resp) {
    try {
        const id = req.params.id;

        const book = await Book.findByIdAndDelete(id);

        if (!book) {
            return resp.status(404).json({
                message: "Livre introuvable"
            });
        }

        resp.json({
            message: "Livre bien supprimé"
        });

    } catch (error) {
        if (error.name === "CastError") {
            return resp.status(400).json({
                message: "Identifiant invalide"
            });
        }

        resp.status(500).json({
            message: "Erreur interne du serveur"
        });
    }
}

// 5. UPDATE : modifier un livre
export async function updateBook(req, resp) {
    try {
        const id = req.params.id;
        const data = req.body;

        const book = await Book.findByIdAndUpdate(
            id,
            data,
            {
                new: true,
                runValidators: true
            }
        );

        if (!book) {
            return resp.status(404).json({
                message: "Livre introuvable"
            });
        }

        resp.json(book);

    } catch (error) {
        if (isInvalidBookInput(error)) {
            return resp.status(400).json({
                message: error.message
            });
        }

        resp.status(500).json({
            message: "Erreur interne du serveur"
        });
    }
}