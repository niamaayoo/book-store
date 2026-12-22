import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from 'cors';
import bookRouter from "./routes/book_routes.js";
import categoryRouter from "./routes/category_routes.js";
import userRouter from "./routes/routes_users.js";

dotenv.config();

const app = express();

app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Route d'accueil
app.get("/", (req, resp) => {
    resp.send("Bienvenue dans notre API");
});

// Routes
app.use("/api/books", bookRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/auth", userRouter);

// Routes inexistantes
app.use((req, resp) => {
    resp.status(404).json({
        message: "Route introuvable"
    });
});

// Gestionnaire global des erreurs
app.use((error, req, resp, next) => {
    console.error(error);
    resp.status(500).json({
        message: "Erreur interne du serveur"
    });
});

if (!process.env.DB_URL) {
    console.error("DB_URL n'est pas configuré dans le fichier .env");
    process.exit(1);
}

// Connexion MongoDB
mongoose.connect(process.env.DB_URL)
.then(() => {
    console.log("DB connected");

    app.listen(process.env.PORT || 3000, () => {
        console.log(
            `Server is running on port ${process.env.PORT || 3000}`
        );
    });
})
.catch((error) => {
    console.log("Erreur MongoDB :", error.message);
});