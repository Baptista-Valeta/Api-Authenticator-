import userModel from "../models/user.model.js";
import { verifyToken } from "../config/jwt.js";

export const authMiddleware = async (req, res, next) => {
    try {
        const autHeader = req.headers.authorization;

        // token não fornecido
        if(!autHeader) {
            return res.status(401).json({message: "Token não fornecido"});
        }

        const token = autHeader;
        console.log("token: ", token);  

        const decoded = verifyToken(token);

        const user = await userModel.findById(decoded.id);

        console.log(user);
        if(!user) {
            return res.status(404).json({message: "Usuário não encontrado!"});
        };

        req.user = user;

        next();
    } catch (err) {
        res.status(401).json({message: "Token inválido ou expirado!", error: err.message});
    }
};