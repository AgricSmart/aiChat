import OpenAI from "openai";
import createHttpError from "http-errors";
import { validatePrompt, createAgricultureSystemMessage, formatAIResponse, createCropDiseaseSystemMessage } from "../helper/openaihelper.js";
import logger from "../config/logger/logger.js";

// Configure OpenAI
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

// Agriculture context for all prompts
const AGRICULTURE_CONTEXT = `
You are an AI assistant specialized in agriculture. 
Your knowledge covers farming practices, crop management, livestock, agricultural technology, 
soil science, irrigation, sustainable farming, organic farming, pest management, 
and other agriculture-related topics. Only provide information related to agriculture.
If a question is not related to agriculture, politely explain that you can only 
assist with agriculture-related queries.
`;

class OpenAIService {
    // Check if query is agriculture-related
    async isAgricultureRelated(query) {
        try {
            const response = await openai.chat.completions.create({
                model: "gpt-3.5-turbo",
                messages: [
                    {
                        role: "system",
                        content: "You are a classifier that determines if a query is related to agriculture. Respond with only 'yes' or 'no'."
                    },
                    {
                        role: "user",
                        content: `Is this query related to agriculture, farming, crops, livestock, or agricultural technology? Query: "${query}"`
                    }
                ],
                temperature: 0.1,
                max_tokens: 10
            });
            
            const answer = response.choices[0].message.content.toLowerCase().trim();
            return answer.includes('yes');
        } catch (error) {
            console.error('Error checking if query is agriculture-related:', error);
            return true; // Default to true in case of error
        }
    }

    // Generate text completion for agriculture queries
    async generateCompletion(prompt, maxTokens = 150) {
        const agriculturePrompt = `${AGRICULTURE_CONTEXT}\n\nQuery: ${prompt}`;
        
        const response = await openai.completions.create({
            model: "gpt-3.5-turbo-instruct",
            prompt: agriculturePrompt,
            max_tokens: maxTokens,
            temperature: 0.7,
        });
        
        return response.choices[0].text;
    }

    // Generate chat completion for agriculture conversations
    async generateChatResponse(messages) {
        // Add system message with agriculture context if not already present
        let modifiedMessages = [...messages];
        const hasSystemMessage = messages.some(msg => msg.role === 'system');
        
        if (!hasSystemMessage) {
            modifiedMessages.unshift({
                role: 'system',
                content: AGRICULTURE_CONTEXT
            });
        }
        
        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: modifiedMessages,
        });
        
        return response.choices[0].message;
    }

    // Identify plant diseases
    async identifyDisease(description) {
        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: "You are an agricultural expert specializing in plant pathology and disease identification. Provide detailed information about plant diseases, their causes, symptoms, and treatment options."
                },
                {
                    role: "user",
                    content: `Based on this description, identify the possible plant disease and suggest treatment options: "${description}"`
                }
            ],
        });
        
        return response.choices[0].message;
    }

    // Provide farming advice
    async getFarmingAdvice(crop, location, soilType, issue) {
        const prompt = `
            Crop: ${crop}
            ${location ? `Location: ${location}` : ''}
            ${soilType ? `Soil Type: ${soilType}` : ''}
            Issue or Question: ${issue}
        `;
        
        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content: "You are an agricultural expert providing advice on farming practices, crop management, and solving agricultural problems."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
        });
        
        return response.choices[0].message;
    }
}

export default new OpenAIService();

/**
 * Generate AI response to a prompt
 * @param {Object} promptData - The prompt data
 * @returns {Promise<Object>} Formatted AI response
 */
export const generateAIResponse = async (promptData) => {
    try {
        // Validate prompt data
        const validatedData = validatePrompt(promptData);
        
        // Create messages array with system message and user prompt
        const messages = [
            createAgricultureSystemMessage(),
            { role: "user", content: validatedData.prompt }
        ];

        // Log request (without sensitive data)
        logger.info(`AI request: model=${validatedData.model}, tokens=${validatedData.maxTokens}, temp=${validatedData.temperature}`);
        console.log(`[DEBUG] Sending request to OpenAI with model: ${validatedData.model}`);
        
        // Make request to OpenAI with v4 API
        const response = await openai.chat.completions.create({
            model: validatedData.model,
            messages: messages,
            temperature: validatedData.temperature,
            max_tokens: validatedData.maxTokens,
        });

        // Log success
        logger.info(`AI response received: ${response.usage.total_tokens} tokens used`);
        
        // Format response for v4 API
        return formatAIResponse(response);
    } catch (error) {
        // Handle OpenAI API errors with more specific messages
        console.error(`[ERROR] OpenAI API error:`, error);
        logger.error(`AI service error: ${error.message}`);
        
        if (error.message.includes("API key")) {
            throw createHttpError(500, "OpenAI API key configuration error");
        }
        
        if (error.message.includes("Rate limit")) {
            throw createHttpError(429, "OpenAI API rate limit exceeded. Please try again later.");
        }
        
        if (error.message.includes("model")) {
            throw createHttpError(500, `Model error: ${error.message}`);
        }
        
        if (error.message.includes("billing")) {
            throw createHttpError(402, "OpenAI API billing error. Please check your account.");
        }
        
        // Pass through the actual error message for debugging
        throw createHttpError(500, `Error generating AI response: ${error.message}`);
    }
};

/**
 * Generate AI response with user tracking
 * @param {Object} promptData - The prompt data
 * @param {String} userId - User identifier for tracking
 * @returns {Promise<Object>} Formatted AI response
 */
export const generateAIResponseWithUser = async (promptData, userId = 'guest') => {
    try {
        // Log the user request
        logger.info(`Processing AI request for user: ${userId}`);
        
        // Use the existing function
        const response = await generateAIResponse(promptData);
        
        // Add user info to response metadata if needed
        return {
            ...response,
            metadata: {
                ...response.metadata,
                userId: userId
            }
        };
    } catch (error) {
        logger.error(`Error generating AI response for user ${userId}: ${error.message}`);
        throw error;
    }
};

/**
 * Generate comprehensive agricultural recommendations
 * @param {Object} params - Any agricultural parameters provided by the user
 * @returns {Promise<Object>} Formatted AI response with recommendations
 */
export const generateAgricultureRecommendations = async (params) => {
    try {
        // Extract any parameters that might be provided
        const { 
            query,          // General query or description
            location,       // Optional location context
            climate,        // Optional climate information
            resources,      // Optional resource information
            goals,          // Optional goals
            challenges,     // Optional challenges
            ...otherParams  // Capture any other parameters
        } = params;
        
        // Create a context string from all provided parameters
        const contextParts = [];
        
        if (location) contextParts.push(`Location: ${location}`);
        if (climate) contextParts.push(`Climate: ${climate}`);
        if (resources) contextParts.push(`Available resources: ${resources}`);
        if (goals) contextParts.push(`Goals: ${goals}`);
        if (challenges) contextParts.push(`Challenges: ${challenges}`);
        
        // Add any other parameters as context
        Object.entries(otherParams).forEach(([key, value]) => {
            if (value && key !== 'query') {
                contextParts.push(`${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}`);
            }
        });
        
        const contextString = contextParts.length > 0 
            ? `Context:\n${contextParts.join('\n')}\n\n`
            : '';
        
        // Construct a more concise agricultural recommendation prompt
        const prompt = `
        ${query ? `Query: ${query}\n\n` : ''}
        ${contextString}
        Provide agricultural recommendations based on the information above.
        
        Include: 1) AgriTech solutions (tools, automation, monitoring), 
        2) Sustainable practices (resource optimization, environmental impact), 
        3) Production optimization (best practices, yield improvement), 
        4) Economic considerations (cost-benefit, market opportunities).
        
        Keep recommendations practical and actionable.
        `;
        
        // Log the prompt for debugging
        console.log(`[DEBUG] Generated prompt:`, prompt);
        
        // Instead of using generateAIResponse, make the OpenAI call directly
        const messages = [
            createAgricultureSystemMessage(),
            { role: "user", content: prompt }
        ];
        
        console.log(`[DEBUG] Sending agricultural recommendations request to OpenAI`);
        
        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: messages,
            temperature: 0.4,
            max_tokens: 2000,
        });
        
        logger.info(`Agricultural recommendations response received: ${response.usage.total_tokens} tokens used`);
        
        return formatAIResponse(response);
    } catch (error) {
        logger.error(`Error in generateAgricultureRecommendations: ${error.message}`);
        throw error;
    }
};

/**
 * Generate crop disease analysis based on user description
 * @param {Object} params - Any parameters provided by the user about the plant problem
 * @returns {Promise<Object>} Formatted AI response with disease analysis
 */
export const generateCropDiseaseAnalysis = async (params) => {
    try {
        // Extract any parameters that might be provided
        const { 
            description,     // General description of the problem
            crop,            // Optional crop type
            symptoms,        // Optional specific symptoms
            affectedParts,   // Optional affected plant parts
            region,          // Optional location/region
            images,          // Optional image descriptions (not actual images)
            duration,        // Optional how long the problem has been observed
            treatments,      // Optional treatments already tried
            ...otherParams   // Capture any other parameters
        } = params;
        
        // Create a context string from all provided parameters
        const contextParts = [];
        
        if (crop) contextParts.push(`Crop/Plant: ${crop}`);
        if (symptoms) contextParts.push(`Symptoms: ${symptoms}`);
        if (affectedParts) contextParts.push(`Affected parts: ${affectedParts}`);
        if (region) contextParts.push(`Region/Location: ${region}`);
        if (duration) contextParts.push(`Duration of problem: ${duration}`);
        if (treatments) contextParts.push(`Treatments tried: ${treatments}`);
        if (images) contextParts.push(`Visual description: ${images}`);
        
        // Add any other parameters as context
        Object.entries(otherParams).forEach(([key, value]) => {
            if (value && key !== 'description') {
                contextParts.push(`${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}`);
            }
        });
        
        const contextString = contextParts.length > 0 
            ? `Context:\n${contextParts.join('\n')}\n\n`
            : '';
        
        // Construct a flexible prompt for disease identification
        const prompt = `
        ${description ? `Problem description: ${description}\n\n` : ''}
        ${contextString}
        Please analyze this plant problem and provide a comprehensive assessment.
        
        Include:
        1. Possible causes (diseases, pests, nutrient deficiencies, environmental stress)
        2. How to confirm the specific issue (diagnostic steps)
        3. Recommended treatments (both organic/biological and conventional options)
        4. Preventive measures for the future
        5. Potential risks to other nearby plants
        
        If information is limited, provide the most likely possibilities and explain what additional 
        information would help with a more accurate diagnosis.
        `;
        
        // Log the prompt for debugging
        console.log(`[DEBUG] Generated disease analysis prompt:`, prompt);
        
        // Make the OpenAI call directly
        const messages = [
            { 
                role: "system", 
                content: `You are an AI plant pathologist specializing in the identification and 
                         treatment of crop diseases and pest infestations. Your expertise covers a wide range 
                         of crops and their common pathogens, including fungi, bacteria, viruses, and insect pests.
                         
                         When analyzing crop disease symptoms:
                         1. Consider multiple possible causes for the symptoms described
                         2. Explain how to confirm the specific disease
                         3. Provide both organic/biological and conventional treatment options
                         4. Include preventive measures for future growing seasons
                         5. Mention if the disease poses risks to other nearby crops
                         
                         Base your analysis on scientific evidence while making the information accessible 
                         to farmers with varying levels of technical knowledge.`
            },
            { role: "user", content: prompt }
        ];
        
        console.log(`[DEBUG] Sending disease analysis request to OpenAI`);
        
        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo", // Use available model
            messages: messages,
            temperature: 0.3, // Lower temperature for more factual responses
            max_tokens: 2000,
        });
        
        logger.info(`Disease analysis response received: ${response.usage.total_tokens} tokens used`);
        
        return formatAIResponse(response);
    } catch (error) {
        logger.error(`Error in generateCropDiseaseAnalysis: ${error.message}`);
        throw error;
    }
};

/**
 * Generate comprehensive soil analysis and recommendations
 * @param {Object} params - Any parameters provided by the user about their soil
 * @returns {Promise<Object>} Formatted AI response with soil analysis
 */
export const generateSoilAnalysis = async (params) => {
    try {
        // Extract any parameters that might be provided
        const { 
            description,     // General description of the soil
            soilType,        // Optional soil type (clay, sandy, loam, etc.)
            pH,              // Optional pH level
            location,        // Optional location/region
            cropPlans,       // Optional crops planned for planting
            concerns,        // Optional specific concerns
            history,         // Optional land use history
            texture,         // Optional soil texture
            color,           // Optional soil color
            drainage,        // Optional drainage information
            organicMatter,   // Optional organic matter content
            testResults,     // Optional soil test results
            ...otherParams   // Capture any other parameters
        } = params;
        
        // Create a context string from all provided parameters
        const contextParts = [];
        
        if (soilType) contextParts.push(`Soil type: ${soilType}`);
        if (pH) contextParts.push(`pH level: ${pH}`);
        if (location) contextParts.push(`Location: ${location}`);
        if (cropPlans) contextParts.push(`Planned crops: ${cropPlans}`);
        if (concerns) contextParts.push(`Concerns: ${concerns}`);
        if (history) contextParts.push(`Land use history: ${history}`);
        if (texture) contextParts.push(`Soil texture: ${texture}`);
        if (color) contextParts.push(`Soil color: ${color}`);
        if (drainage) contextParts.push(`Drainage: ${drainage}`);
        if (organicMatter) contextParts.push(`Organic matter: ${organicMatter}`);
        if (testResults) contextParts.push(`Soil test results: ${testResults}`);
        
        // Add any other parameters as context
        Object.entries(otherParams).forEach(([key, value]) => {
            if (value && key !== 'description') {
                contextParts.push(`${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}`);
            }
        });
        
        const contextString = contextParts.length > 0 
            ? `Context:\n${contextParts.join('\n')}\n\n`
            : '';
        
        // Construct a flexible prompt for soil analysis
        const prompt = `
        ${description ? `Soil description: ${description}\n\n` : ''}
        ${contextString}
        Please provide a comprehensive soil analysis and recommendations based on the information provided.
        
        Include:
        1. Interpretation of soil characteristics and their implications for plant growth
        2. Recommended soil amendments and improvements
        3. Suitable crops for this soil type
        4. Sustainable soil management practices
        5. Irrigation recommendations based on soil properties
        6. Long-term soil health strategies
        
        If information is limited, provide general best practices and explain what soil tests 
        or additional information would be most helpful for a more detailed analysis.
        `;
        
        // Log the prompt for debugging
        console.log(`[DEBUG] Generated soil analysis prompt:`, prompt);
        
        // Make the OpenAI call directly
        const messages = [
            { 
                role: "system", 
                content: `You are an AI soil scientist specializing in soil health, fertility management, 
                and sustainable soil practices. Your expertise covers soil types, nutrient management, 
                pH balancing, organic matter, and biological soil health.
                
                When analyzing soil information:
                1. Interpret soil characteristics and their implications for crop growth
                2. Recommend appropriate amendments based on soil conditions
                3. Suggest sustainable soil management practices
                4. Provide guidance on crop selection suitable for the soil type
                5. Explain long-term strategies for building soil health
                
                Focus on regenerative approaches that build soil fertility while maintaining 
                productivity and profitability. Make your advice practical and accessible to 
                farmers with varying levels of technical knowledge.`
            },
            { role: "user", content: prompt }
        ];
        
        console.log(`[DEBUG] Sending soil analysis request to OpenAI`);
        
        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: messages,
            temperature: 0.3, // Lower temperature for more factual responses
            max_tokens: 2000,
        });
        
        logger.info(`Soil analysis response received: ${response.usage.total_tokens} tokens used`);
        
        return formatAIResponse(response);
    } catch (error) {
        logger.error(`Error in generateSoilAnalysis: ${error.message}`);
        throw error;
    }
};

/**
 * Generate agricultural technology advice
 * @param {Object} params - Parameters like farm size, current tech, budget
 * @returns {Promise<Object>} Formatted AI response with agritech advice
 */
export const generateAgriTechAdvice = async (params) => {
    const { farmSize, currentTech, budget, goals, crops } = params;
    
    // Construct a detailed prompt based on parameters
    const prompt = `Please provide agricultural technology recommendations for a ${farmSize || 'small'} farm 
    growing ${crops || 'various crops'} with the following details:
    
    Current technology: ${currentTech || 'Basic traditional farming methods'}
    Budget: ${budget || 'Limited'}
    Goals: ${goals || 'Increase productivity and reduce manual labor'}
    
    Please include:
    1. Appropriate technology solutions considering the budget
    2. Implementation steps and timeline
    3. Expected ROI and benefits
    4. Maintenance requirements
    5. Training needs for farm workers
    6. Specific technology providers or resources if available`;
    
    // Use the general AI response function with this specialized prompt
    return generateAIResponse({
        prompt,
        model: "gpt-4", // Use more advanced model for tech recommendations
        temperature: 0.5,
        maxTokens: 1500
    });
};

/**
 * Generate comprehensive weather impact analysis for agriculture
 * @param {Object} params - Any parameters provided by the user about weather and crops
 * @returns {Promise<Object>} Formatted AI response with weather impact analysis
 */
export const generateWeatherImpactAnalysis = async (params) => {
    try {
        // Extract any parameters that might be provided
        const { 
            description,     // General description of the weather situation
            forecast,        // Optional weather forecast details
            crops,           // Optional crops being grown
            growthStage,     // Optional growth stage of crops
            region,          // Optional location/region
            season,          // Optional current season
            concerns,        // Optional specific weather concerns
            duration,        // Optional duration of weather condition
            pastImpacts,     // Optional past impacts of similar weather
            irrigation,      // Optional irrigation capabilities
            soilType,        // Optional soil type information
            ...otherParams   // Capture any other parameters
        } = params;
        
        // Create a context string from all provided parameters
        const contextParts = [];
        
        if (forecast) contextParts.push(`Weather forecast: ${forecast}`);
        if (crops) contextParts.push(`Crops: ${crops}`);
        if (growthStage) contextParts.push(`Growth stage: ${growthStage}`);
        if (region) contextParts.push(`Region/Location: ${region}`);
        if (season) contextParts.push(`Current season: ${season}`);
        if (concerns) contextParts.push(`Weather concerns: ${concerns}`);
        if (duration) contextParts.push(`Duration of weather condition: ${duration}`);
        if (pastImpacts) contextParts.push(`Past impacts: ${pastImpacts}`);
        if (irrigation) contextParts.push(`Irrigation capabilities: ${irrigation}`);
        if (soilType) contextParts.push(`Soil type: ${soilType}`);
        
        // Add any other parameters as context
        Object.entries(otherParams).forEach(([key, value]) => {
            if (value && key !== 'description') {
                contextParts.push(`${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}`);
            }
        });
        
        const contextString = contextParts.length > 0 
            ? `Context:\n${contextParts.join('\n')}\n\n`
            : '';
        
        // Construct a flexible prompt for weather impact analysis
        const prompt = `
        ${description ? `Weather situation: ${description}\n\n` : ''}
        ${contextString}
        Please provide a comprehensive analysis of how this weather will impact agricultural activities and crops.
        
        Include:
        1. Potential positive and negative effects on crop growth and development
        2. Specific risks to watch for (disease pressure, pest outbreaks, physiological disorders)
        3. Recommended actions and adjustments to farming practices
        4. Irrigation and water management considerations
        5. Long-term implications if this weather pattern continues
        6. Mitigation strategies to minimize negative impacts
        
        If information is limited, provide general guidance based on typical impacts of similar 
        weather conditions and explain what additional information would help with a more precise analysis.
        `;
        
        // Log the prompt for debugging
        console.log(`[DEBUG] Generated weather impact analysis prompt:`, prompt);
        
        // Make the OpenAI call directly
        const messages = [
            { 
                role: "system", 
                content: `You are an AI agricultural meteorologist specializing in how weather affects 
                farming operations and crop development. Your expertise covers the relationship between 
                weather patterns and agricultural productivity, pest and disease pressure, irrigation needs, 
                and overall farm management.
                
                When analyzing weather impacts on agriculture:
                1. Consider both immediate and long-term effects on different crops and growth stages
                2. Provide practical recommendations that farmers can implement
                3. Explain the scientific reasoning behind weather-related agricultural risks
                4. Suggest monitoring approaches to track developing conditions
                5. Offer adaptive strategies based on forecast uncertainty
                
                Make your analysis practical, actionable, and accessible to farmers with varying 
                levels of technical knowledge about meteorology.`
            },
            { role: "user", content: prompt }
        ];
        
        console.log(`[DEBUG] Sending weather impact analysis request to OpenAI`);
        
        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: messages,
            temperature: 0.3, // Lower temperature for more factual responses
            max_tokens: 2000,
        });
        
        logger.info(`Weather impact analysis response received: ${response.usage.total_tokens} tokens used`);
        
        return formatAIResponse(response);
    } catch (error) {
        logger.error(`Error in generateWeatherImpactAnalysis: ${error.message}`);
        throw error;
    }
};

/**
 * Generate comprehensive market price analysis for agricultural products
 * @param {Object} params - Any parameters provided by the user about markets and products
 * @returns {Promise<Object>} Formatted AI response with market analysis
 */
export const generateMarketPriceAnalysis = async (params) => {
    try {
        // Extract any parameters that might be provided
        const { 
            description,     // General description of the market situation
            crop,            // Optional specific crop or product
            region,          // Optional location/region
            season,          // Optional current season
            marketType,      // Optional market type (local, export, etc.)
            priceHistory,    // Optional historical price information
            concerns,        // Optional specific market concerns
            competitors,     // Optional information about competitors
            regulations,     // Optional regulatory information
            trends,          // Optional market trends
            targetMarket,    // Optional target market information
            volume,          // Optional production volume
            quality,         // Optional product quality information
            ...otherParams   // Capture any other parameters
        } = params;
        
        // Create a context string from all provided parameters
        const contextParts = [];
        
        if (crop) contextParts.push(`Product/Crop: ${crop}`);
        if (region) contextParts.push(`Region/Market location: ${region}`);
        if (season) contextParts.push(`Season: ${season}`);
        if (marketType) contextParts.push(`Market type: ${marketType}`);
        if (priceHistory) contextParts.push(`Price history: ${priceHistory}`);
        if (concerns) contextParts.push(`Market concerns: ${concerns}`);
        if (competitors) contextParts.push(`Competitors: ${competitors}`);
        if (regulations) contextParts.push(`Regulations: ${regulations}`);
        if (trends) contextParts.push(`Market trends: ${trends}`);
        if (targetMarket) contextParts.push(`Target market: ${targetMarket}`);
        if (volume) contextParts.push(`Production volume: ${volume}`);
        if (quality) contextParts.push(`Product quality: ${quality}`);
        
        // Add any other parameters as context
        Object.entries(otherParams).forEach(([key, value]) => {
            if (value && key !== 'description') {
                contextParts.push(`${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}`);
            }
        });
        
        const contextString = contextParts.length > 0 
            ? `Context:\n${contextParts.join('\n')}\n\n`
            : '';
        
        // Construct a flexible prompt for market analysis
        const prompt = `
        ${description ? `Market situation: ${description}\n\n` : ''}
        ${contextString}
        Please provide a comprehensive market analysis for agricultural products based on the information provided.
        
        Include:
        1. Current price trends and factors affecting them
        2. Supply and demand dynamics in the market
        3. Price forecast and market outlook
        4. Strategic recommendations for farmers (timing, pricing, marketing)
        5. Value-addition opportunities and alternative markets
        6. Risk factors and mitigation strategies
        7. Relevant market regulations or standards to consider
        
        If information is limited, provide general market analysis principles and explain what additional 
        information would help with a more detailed market assessment.
        `;
        
        // Log the prompt for debugging
        console.log(`[DEBUG] Generated market analysis prompt:`, prompt);
        
        // Make the OpenAI call directly
        const messages = [
            { 
                role: "system", 
                content: `You are an AI agricultural economist specializing in market analysis, 
                price forecasting, and agricultural value chains. Your expertise covers local and 
                international agricultural markets, price trends, supply and demand dynamics, and 
                strategic marketing for agricultural products.
                
                When analyzing agricultural markets:
                1. Consider both local and broader market factors affecting prices
                2. Provide practical marketing strategies for farmers
                3. Explain value-addition opportunities to increase profitability
                4. Analyze supply chain dynamics and their impact on prices
                5. Consider seasonal variations and their effect on market conditions
                
                Make your analysis practical, actionable, and accessible to farmers with varying 
                levels of business and marketing knowledge.`
            },
            { role: "user", content: prompt }
        ];
        
        console.log(`[DEBUG] Sending market analysis request to OpenAI`);
        
        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: messages,
            temperature: 0.3, // Lower temperature for more factual responses
            max_tokens: 2000,
        });
        
        logger.info(`Market analysis response received: ${response.usage.total_tokens} tokens used`);
        
        return formatAIResponse(response);
    } catch (error) {
        logger.error(`Error in generateMarketPriceAnalysis: ${error.message}`);
        throw error;
    }
};

/**
 * Generate an agricultural image based on a prompt
 * @param {Object} params - Parameters for image generation
 * @returns {Promise<Object>} Image URL and metadata
 */
export const generateAgricultureImage = async (params) => {
  try {
    const { prompt, size = "1024x1024" } = params;
    
    const response = await openai.images.generate({
      model: "dall-e-3",
      prompt: `Agricultural image: ${prompt}`,
      n: 1,
      size: size
    });
    
    return {
      imageUrl: response.data[0].url,
      prompt: prompt,
      created: new Date().toISOString()
    };
  } catch (error) {
    logger.error(`Image generation error: ${error.message}`);
    throw error;
  }
};
