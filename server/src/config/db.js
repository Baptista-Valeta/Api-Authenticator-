import mongoose from "mongoose";

// const uri =process.env.MONGO_URI;

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("DB conectado com sucesso");
    }catch (err) {
        console.error("Erro ao conectar com o banco", err.message);
    };
};

export default connectDb;

 