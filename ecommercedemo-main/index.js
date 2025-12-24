import './polyfill.js';
import express from "express";
// import { dbConnection } from "./Database/dbConnection.js";
import { connectSqlServer, connectDB } from "./Database/dbConnection.js";

import { bootstrap } from "./src/bootstrap.js";
import dotenv from "dotenv";
import morgan from "morgan";
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors'
// import { createOnlineOrder } from "./src/modules/order/order.controller.js";

dotenv.config();
const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

app.use(cors({
    origin: true,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Authorization', 'Origin', 'X-Requested-With', 'Content-Type', 'Accept']
}));

// Routes
app.get('/', (_, res) => {
    res.send('<h2>Welcome to Redeyecreation</h2>');
});

const port = 4000;
// app.post('/webhook', express.raw({type: 'application/json'}),createOnlineOrder );
app.use(morgan("dev"));
// app.use(express.static("uploads"));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


bootstrap(app);

const PORT = process.env.PORT || 4000;

// dbConnection()
connectDB();
connectSqlServer();
// .then(() => {
//     console.log(`✅ Connected to MongoDB database: ${mongoose.connection.name}`);
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
// })
// .catch((error) => {
//     console.error("❌ Failed to connect to the database. Server not started.", error);
//     process.exit(1); // Exit the process if the database connection fails
// });

app.get('/health', async (req, res) => {
    try {
        await mongoose.connection.db.admin().ping();
        res.status(200).json({ status: 'OK', message: 'Database is connected' });
    } catch (error) {
        res.status(500).json({ status: 'ERROR', message: 'Database is not connected', error: error.message });
    }
});