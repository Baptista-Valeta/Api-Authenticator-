import userModel from "../models/user.model.js";
import { verifyToken } from "../config/jwt.js";

export const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        console.log(authHeader)

        // token não fornecido
        if(!authHeader) {
            return res.status(401).json({message: "Token não fornecido"});
        }

        const token = authHeader;
        
        console.log("token:", token);

        // if(scheme !== "Bearer" || !token) {
        //     return res.status(401).json({message: "Formato do token inválido. Use: Bearer <token>"});
        // }

        const decoded = verifyToken(token); // verifica o token

        const user = await userModel.findById(decoded.id);

        if(!user) {
            return res.status(404).json({message: "Usuário não encontrado!"});
        };

        req.user = user; // agora qualquer rota pode acessar req.user

        next();
    } catch (err) {
        res.status(401).json({message: "Token inválido ou expirado!", error: err.message});
    }
};
