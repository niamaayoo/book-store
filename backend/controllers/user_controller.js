
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/user.js";
import dotenv from "dotenv";
dotenv.config();
// REGISTER
export async function register(req, resp) {
    try {
        const { userName, password } = req.body;

        if (!userName || !password) {
            return resp.status(400).json({
                msg: "Nom d'utilisateur et mot de passe obligatoires"
            });
        }

        // Vérifier si l'utilisateur existe
        const existingUser = await User.findOne({ userName });

        if (existingUser) {
            return resp.status(409).json({
                msg: "Cet utilisateur existe déjà"
            });
        }

        // Hashage du mot de passe
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Créer l'utilisateur
        await User.create({
            userName,
            password: hashedPassword,
            role: "USER"
        });

        resp.status(201).json({
            msg: "Utilisateur créé avec succès"
        });

    } catch (error) {
        resp.status(500).json({
            msg: "Erreur lors de l'inscription",
            error: error.message
        });
    }
}

// LOGIN
export async function login(req, resp) {
    try {
        const { userName, password } = req.body;

        if (
            typeof userName !== "string" ||
            typeof password !== "string"
        ) {
            return resp.status(400).json({
                msg: "Nom d'utilisateur et mot de passe obligatoires"
            });
        }

        // Chercher l'utilisateur
        const user = await User.findOne({ userName });

        if (!user) {
            return resp.status(401).json({
                msg: "Nom d'utilisateur ou mot de passe incorrect"
            });
        }

        // Comparer les mots de passe
        const passwordMatches = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatches) {
            return resp.status(401).json({
                msg: "Nom d'utilisateur ou mot de passe incorrect"
            });
        }

        // Vérifier la clé secrète
        if (!process.env.JWT_SECRET) {
            return resp.status(500).json({
                msg: "JWT_SECRET n'est pas configuré"
            });
        }

        // Générer le JWT
        const token = jwt.sign(
            {
                userId: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        resp.status(200).json({
            msg: "Connexion réussie",
            token: token
        });

    } catch (error) {
        resp.status(500).json({
            msg: "Erreur lors de la connexion",
            error: error.message
        });
    }
}

// PROFILE
export async function profile(req, resp) {
    try {
        const user = await User.findById(req.user.userId)
            .select("-password");

        if (!user) {
            return resp.status(404).json({
                msg: "Utilisateur introuvable"
            });
        }

        resp.json({
            msg: "Accès autorisé",
            user
        });

    } catch (error) {
        resp.status(500).json({
            msg: "Erreur serveur"
        });
    }
}