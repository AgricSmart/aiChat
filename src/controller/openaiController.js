import { 
    generateAIResponse, 
    generateAgricultureRecommendations,
    generateCropDiseaseAnalysis,
    generateAgriTechAdvice,
    generateSoilAnalysis,
    generateWeatherImpactAnalysis,
    generateMarketPriceAnalysis,
    generateAgricultureImage
} from "../services/openaiService.js";
import logger from "../config/logger/logger.js";

/**
 * Handle general AI prompt requests
 * @param {Request} req - Express request object
 * @param {Response} res - Express response object
 */
export const handleAIPrompt = async (req, res) => {
    try {
        const userId = 'guest'; // Default user ID since there's no authentication
        logger.info(`AI prompt request received from user: ${userId}`);
        
        const response = await generateAIResponse(req.body);
        
        const responseWithUser = {
            ...response,
            userId: userId
        };
        
        res.status(200).json({
            success: true,
            data: responseWithUser
        });
    } catch (error) {
        logger.error(`AI prompt error: ${error.message}`);
        
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

/**
 * Handle general agricultural recommendations requests
 * @param {Request} req - Express request object
 * @param {Response} res - Express response object
 */
export const handleAgricultureRecommendations = async (req, res) => {
    try {
        const userId = req.user?._id || 'guest';
        logger.info(`Agriculture recommendations requested by user: ${userId}`);
        
        // Log the request body for debugging
        console.log(`[DEBUG] Request body:`, req.body);
        
        // No validation required - we accept any parameters
        
        const response = await generateAgricultureRecommendations(req.body);
        
        res.status(200).json({
            success: true,
            data: response
        });
    } catch (error) {
        // Log the full error for debugging
        logger.error(`Agriculture recommendations error: ${error.message}`);
        logger.error(`Error stack: ${error.stack}`);
        
        // Return error response with more details
        res.status(500).json({
            success: false,
            error: error.message || "Error generating recommendations",
            details: process.env.NODE_ENV === 'development' ? error.stack : undefined
        });
    }
};

/**
 * Handle crop disease identification requests
 * @param {Request} req - Express request object
 * @param {Response} res - Express response object
 */
export const handleCropDiseaseIdentification = async (req, res) => {
    try {
        const userId = req.user?._id || 'guest';
        logger.info(`Crop disease identification requested by user: ${userId}`);
        
        // Log the request body for debugging
        console.log(`[DEBUG] Disease identification request body:`, req.body);
        
        // No validation required - we accept any parameters
        
        const response = await generateCropDiseaseAnalysis(req.body);
        
        res.status(200).json({
            success: true,
            data: response
        });
    } catch (error) {
        // Log the full error for debugging
        logger.error(`Crop disease identification error: ${error.message}`);
        logger.error(`Error stack: ${error.stack}`);
        
        // Return error response with more details
        res.status(500).json({
            success: false,
            error: error.message || "Error analyzing crop disease",
            details: process.env.NODE_ENV === 'development' ? error.stack : undefined
        });
    }
};

/**
 * Handle agricultural technology advice requests
 * @param {Request} req - Express request object
 * @param {Response} res - Express response object
 */
export const handleAgriTechAdvice = async (req, res) => {
    try {
        logger.info(`AgriTech advice request received from user: ${req.user?._id || 'unauthenticated'}`);
        
        const response = await generateAgriTechAdvice(req.body);
        
        res.status(200).json({
            success: true,
            data: response
        });
    } catch (error) {
        logger.error(`AgriTech advice error: ${error.message}`);
        throw error;
    }
};

/**
 * Handle soil analysis requests
 * @param {Request} req - Express request object
 * @param {Response} res - Express response object
 */
export const handleSoilAnalysis = async (req, res) => {
    try {
        const userId = req.user?._id || 'guest';
        logger.info(`Soil analysis requested by user: ${userId}`);
        
        // Log the request body for debugging
        console.log(`[DEBUG] Soil analysis request body:`, req.body);
        
        // No validation required - we accept any parameters
        
        const response = await generateSoilAnalysis(req.body);
        
        res.status(200).json({
            success: true,
            data: response
        });
    } catch (error) {
        // Log the full error for debugging
        logger.error(`Soil analysis error: ${error.message}`);
        logger.error(`Error stack: ${error.stack}`);
        
        // Return error response with more details
        res.status(500).json({
            success: false,
            error: error.message || "Error analyzing soil",
            details: process.env.NODE_ENV === 'development' ? error.stack : undefined
        });
    }
};

/**
 * Handle weather impact analysis requests
 * @param {Request} req - Express request object
 * @param {Response} res - Express response object
 */
export const handleWeatherImpactAnalysis = async (req, res) => {
    try {
        const userId = req.user?._id || 'guest';
        logger.info(`Weather impact analysis requested by user: ${userId}`);
        
        // Log the request body for debugging
        console.log(`[DEBUG] Weather impact analysis request body:`, req.body);
        
        // No validation required - we accept any parameters
        
        const response = await generateWeatherImpactAnalysis(req.body);
        
        res.status(200).json({
            success: true,
            data: response
        });
    } catch (error) {
        // Log the full error for debugging
        logger.error(`Weather impact analysis error: ${error.message}`);
        logger.error(`Error stack: ${error.stack}`);
        
        // Return error response with more details
        res.status(500).json({
            success: false,
            error: error.message || "Error analyzing weather impact",
            details: process.env.NODE_ENV === 'development' ? error.stack : undefined
        });
    }
};

/**
 * Handle market price analysis requests
 * @param {Request} req - Express request object
 * @param {Response} res - Express response object
 */
export const handleMarketPriceAnalysis = async (req, res) => {
    try {
        const userId = req.user?._id || 'guest';
        logger.info(`Market price analysis requested by user: ${userId}`);
        
        // Log the request body for debugging
        console.log(`[DEBUG] Market analysis request body:`, req.body);
        
        // No validation required - we accept any parameters
        
        const response = await generateMarketPriceAnalysis(req.body);
        
        res.status(200).json({
            success: true,
            data: response
        });
    } catch (error) {
        // Log the full error for debugging
        logger.error(`Market price analysis error: ${error.message}`);
        logger.error(`Error stack: ${error.stack}`);
        
        // Return error response with more details
        res.status(500).json({
            success: false,
            error: error.message || "Error analyzing market prices",
            details: process.env.NODE_ENV === 'development' ? error.stack : undefined
        });
    }
};

/**
 * Handle agricultural image generation requests
 * @param {Request} req - Express request object
 * @param {Response} res - Express response object
 */
export const handleImageGeneration = async (req, res) => {
    try {
        logger.info(`Image generation request received from user: ${req.user?._id || 'unauthenticated'}`);
        
        const { prompt, size } = req.body;
        
        if (!prompt) {
            return res.status(400).json({
                success: false,
                error: "Prompt is required for image generation"
            });
        }
        
        // Validate size if provided
        if (size && !['256x256', '512x512', '1024x1024', '1792x1024', '1024x1792'].includes(size)) {
            return res.status(400).json({
                success: false,
                error: "Invalid size. Supported sizes: 256x256, 512x512, 1024x1024, 1792x1024, 1024x1792"
            });
        }
        
        const response = await generateAgricultureImage({
            prompt,
            size: size || "1024x1024"
        });
        
        res.status(200).json({
            success: true,
            data: response
        });
    } catch (error) {
        logger.error(`Image generation error: ${error.message}`);
        
        // Handle specific OpenAI errors
        if (error.response?.status === 429) {
            return res.status(429).json({
                success: false,
                error: "Rate limit exceeded. Please try again later."
            });
        }
        
        throw error;
    }
}; 