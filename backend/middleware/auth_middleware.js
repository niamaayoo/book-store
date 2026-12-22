import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();
export function verifyToken(req, resp, next) {
     const authHeader = req.headers.authorization;
    try {

        if (!authHeader) {
            return resp.status(401).json({
                msg: "Token manquant"
            });
        }

        // Format: Bearer TOKEN
        const token = authHeader.split(" ")[1];

        if (!token || !authHeader.startsWith("Bearer ")) {
            return resp.status(401).json({
                msg: "Format du token invalide"
            });
        }

        // Vérifier le token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Stocker les informations dans req
        req.user = decoded;

        // Passer au middleware suivant
        next();

    } catch (error) {
        return resp.status(401).json({
            msg: "Token invalide ou expiré"
        });
    }
}