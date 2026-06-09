import bcrypt from "bcrypt";
import { generateToken } from "../config/jwt.js";
import userModel from "../models/user.model.js";

export const register = async (req, res) => {
    try{
        const { name, email, password, role } = req.body;
        const userExists = await userModel.findOne({email: email});

        if(userExists) {
            return res.status(400).json({message: "Email já existe"});
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // create user
        const user = await userModel.create({
            name,
            email,
            password: hashedPassword,
            role
        }); 

        return res.status(201).json({message: "User criado", user});
    } catch (err) {
        return res.status(500).json({message: "Erro ao criar user", error: err.message});
    }
}; 

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({email: email});

        if(!user) {
            return res.status(401).json({message: "Credenciais inválidas"});
        } 

        // compara as passwords
        const isMatch = await bcrypt.compare(password, user.password);

        // se as passwords não baterem, retorna erro
        if(!isMatch) { 
            return res.status(401).json({message: "Credenciais inválidas"});
        }
        
        // gera token jwt para o user
        const token = generateToken({
            id: user._id,
            email: user.email
        });

        return res.status(200).json({message: token});

    } catch (err) {
        return res.status(500).json({
            message: "Erro ao fazer login",
            error: err.message
        });
    };
};

export const getProfile = async(req, res) => {
    res.json(req.user)
};

export const putProfile = async(req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const user = await userModel.findByIdAndUpdate({_id: req.user._id}, {name, email, password, role});

        if(!user) {
            return res.status(404.).json({message: "Usuário não encontrado"});
        }

        return res.status(200).json({message: "Usuário atualizado", User: user});
    }catch (err) {
        return res.status(500).json({message: "Erro ao atualizar usuário!", error: err.message});
    };
};

export const deleteProfile = async(req, res) => {
    try {
        const user = await userModel.findByIdAndDelete({_id: req.user.id});

        if(!user) {
            return res.status(404).json({message: "Usuário inexistente. Impossível deletar"});
        }

        return res.status(200).json({message: "Usuário deletado"});
    }catch (err) {
        return res.status(500).json({message: "Erro ao deletar usuário", error: err.message});
    };
};

export const allProfile = async (req, res) => {
    try {
        const users = await userModel.find();

        if(!users) {
            return res.status(404).json({message: "Usuários não encontrados"});
        }

        return res.status(200).json({message: "Usuários registrados: ", users: users});
    }catch (err) {
        return res.status(500).json({message: "Erro ao buscar usuários", error: err.message});
    }
}