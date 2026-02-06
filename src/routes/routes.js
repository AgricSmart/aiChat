import express from "express";
import openaiRoutes from "./openai.routes.js";


const router = express.Router();

const baseUrl = '/api/v1'
router.use(`${baseUrl}/ai`, openaiRoutes);


export default router;
