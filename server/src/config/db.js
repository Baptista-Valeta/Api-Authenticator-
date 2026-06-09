import mongoose from "mongoose";

const uri = "mongodb://127.0.0.1:27017/usersAuthentication";

const connectDb = async () => {
    try {
        await mongoose.connect(uri);
        console.log("DB conectado com sucesso");
    }catch (err) {
        console.error("Erro ao conectar com o banco", );
    };
};

export default connectDb;

