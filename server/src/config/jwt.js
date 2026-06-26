import jwt from "jsonwebtoken";

// função para gerar token jwt
export const generateToken = (payload) => {
    console.log();
    return jwt.sign(
        payload,
        process.env.JWT_SECRECT,
        {expiresIn: process.env.JWT_EXPIRES_IN}
    );
}

// função para verificar token jwt
export const verifyToken = (token) => {
    return jwt.verify(token, process.env.JWT_SECRECT);
}
