import dotenv from"dotenv"
dotenv.config({path:"./config/.env"})
const mongoUrl = process.env.MONGOURL
const jwtSecret = process.env.JWT_SECRET
export const env = { mongoUrl, jwtSecret };