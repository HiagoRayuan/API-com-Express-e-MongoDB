import mongoose, { mongo } from "mongoose";

async function conectaNaDatabase() {
    mongoose.connect("mongodb+srv://admin:admin123@cluster0.dbktovt.mongodb.net/livraria");

    return mongoose.connection;
} 

export default conectaNaDatabase;