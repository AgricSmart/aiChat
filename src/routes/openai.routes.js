import express from 'express';
import { 
  handleAIPrompt,
  handleAgricultureRecommendations,
  handleCropDiseaseIdentification,
  handleAgriTechAdvice,
  handleSoilAnalysis,
  handleWeatherImpactAnalysis,
  handleMarketPriceAnalysis,
  handleImageGeneration
} from '../controller/openaiController.js';
import { 
  generateAgricultureRecommendations,
  generateCropDiseaseAnalysis,
  generateAgriTechAdvice,
  generateSoilAnalysis,
  generateWeatherImpactAnalysis,
  generateMarketPriceAnalysis,
  generateAgricultureImage
} from '../services/openaiService.js';

const router = express.Router();

// Route for general AI prompt
router.post('/prompt', handleAIPrompt);

// Route for agriculture recommendations
router.post('/recommendations', handleAgricultureRecommendations);

// Route for crop disease identification
router.post('/disease-identification', handleCropDiseaseIdentification);

// Route for agritech advice
router.post('/agritech', handleAgriTechAdvice);

// Route for soil analysis
router.post('/soil-analysis', handleSoilAnalysis);

// Route for weather impact analysis
router.post('/weather-impact', handleWeatherImpactAnalysis);

// Route for market price analysis
router.post('/market-analysis', handleMarketPriceAnalysis);

// Route for image generation
router.post('/generate-image', handleImageGeneration);

// Additional routes for specialized agriculture functions
router.post('/disease-analysis', async (req, res) => {
  try {
    const result = await generateCropDiseaseAnalysis(req.body);
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/agritech', async (req, res) => {
  try {
    const result = await generateAgriTechAdvice(req.body);
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/soil-analysis', async (req, res) => {
  try {
    const result = await generateSoilAnalysis(req.body);
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/weather-impact', async (req, res) => {
  try {
    const result = await generateWeatherImpactAnalysis(req.body);
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/market-analysis', async (req, res) => {
  try {
    const result = await generateMarketPriceAnalysis(req.body);
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

router.post('/generate-image', async (req, res) => {
  try {
    const result = await generateAgricultureImage(req.body);
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Add a test endpoint
router.get('/test', async (req, res) => {
    try {
        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                { role: "system", content: "You are a helpful assistant." },
                { role: "user", content: "Say hello world" }
            ],
            max_tokens: 10
        });
        
        res.status(200).json({
            success: true,
            message: "OpenAI connection successful",
            response: response.choices[0].message.content
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

export default router; 