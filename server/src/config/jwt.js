import jwt from "jsonwebtoken";

// função para gerar token jwt
export const generateToken = (payload) => {
    return jwt.sign(
        payload,
         process.env.JWT_SECRECT, 
         {expiresIn: process.env.JWT_EXPIRES_IN}
    );
}

// função para verificar token jwt
export const verifyToken = (token) => {
    console.log("retorno da verificação do token: ", jwt.verify(token, process.env.JWT_SECRECT));
    
    return jwt.verify(token, process.env.JWT_SECRECT);
}