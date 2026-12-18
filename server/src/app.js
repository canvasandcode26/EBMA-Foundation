
import express from 'express'
import cors from "cors"
import cookieParser from "cookie-parser"
import errorHandler from './middleware/error.middleware.js';
const app = express();
app.use(cors({
    origin: true,
    credentials: true
}));
app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded())
app.use(express.static("public"))
app.use(errorHandler)

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to Ngo API................."
    })
})
export default app;