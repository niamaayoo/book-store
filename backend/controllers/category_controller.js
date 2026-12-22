import Category from "../models/Category.js";

export async function getAllCategories(req, resp) {
    try {
        const categories = await Category.find();
        resp.json(categories);
    } catch (error) {
        resp.status(500).json({
            message: "Erreur interne du serveur"
        });
    }
}

export async function addCategory(req, resp) {
    try {
        const category = await Category.create(req.body);
        resp.status(201).json({
            message: "Categorie ajoutée",
            category
        });
    } catch (error) {
        if (error.name === "ValidationError") {
            return resp.status(400).json({
                message: error.message
            });
        }
        if (error.code === 11000) {
            return resp.status(409).json({
                message: "Cette categorie existe déjà"
            });
        }
        resp.status(500).json({
            message: "Erreur interne du serveur"
        });
    }
}