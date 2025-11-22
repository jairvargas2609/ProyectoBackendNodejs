import { DataSource } from "typeorm"
import dotenv from "dotenv";
import { User } from "../entyties/User";
import envs from "../config/environment-vars"

dotenv.config();
export const AppDataSource = new DataSource({
    type: "mysql",
    port: Number(envs.DB_PORT),
    username: envs.DB_USER,
    password: envs.DB_PASSWORD,
    database: envs.DB_NAME,
    synchronize:true,
    logging:true,
    entyties: [User],
})

// conectar a la BD
export const connectDB = async () =>{
    try {
        AppDataSource.initialize();
        console.log("Conectado a la base de datos");
    } catch (error){
        console.error("Error al conectar a la base de datos:", error);
        process.exit(1);
    }
}