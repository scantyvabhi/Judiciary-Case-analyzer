// api-handler.js - Handles AI API calls

/**
 * Configuration for different AI providers
 * YOU NEED TO ADD YOUR API KEY HERE
 */
const API_CONFIG = {
    // Choose your provider: 'openai', 'anthropic', 'gemini'
    provider: 'openai',
    
    // Add your API keys here
    keys: {
        openai: 'YOUR_OPENAI_API_KEY_HERE',
        anthropic: 'YOUR_ANTHROPIC_API_KEY_HERE',
        gemini: 'YOUR_GEMINI_API_KEY_HERE'
    },
    
    // API endpoints
    endpoints: {
        openai: 'https://api.openai.com/v1/chat/completions',
        anthropic: 'https://api.anthropic.com/v1/messages',
        gemini: 'https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent'
    },
    
    // Model names
    models: {
        openai: 'gpt-4',
        anthropic: 'claude-3-5-sonnet-20241022',
        gemini: 'gemini-1.5-flash'
    }
};

/**
 * Main function to analyze case using AI
 * @param {string} prompt - The complete prompt with case details
 * @returns {Promise<object>} - Parsed JSON response from AI
 */
async function analyzeCaseWithAI(prompt) {
    const provider = API_CONFIG.provider;
    
    try {
        let response;
        
        switch(provider) {
            case 'openai':
                response = await callOpenAI(prompt);
                break;
            case 'anthropic':
                response = await callAnthropic(prompt);
                break;
            case 'gemini':
                response = await callGemini(prompt);
                break;
            default:
                throw new Error('Invalid API provider configured');
        }
        
        return response;
    } catch (error) {
        console.error('API Error:', error);
        throw new Error(`Failed to analyze case: ${error.message}`);
    }
}

/**
 * Call OpenAI API
 */
async function callOpenAI(prompt) {
    const apiKey = API_CONFIG.keys.openai;
    
    if (!apiKey || apiKey === 'YOUR_OPENAI_API_KEY_HERE') {
        throw new Error('OpenAI API key not configured. Please add your API key in api-handler.js');
    }
    
    const response = await fetch(API_CONFIG.endpoints.openai, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: API_CONFIG.models.openai,
            messages: [
                {
                    role: 'user',
                    content: prompt
                }
            ],
            temperature: 0.7,
            max_tokens: 2000
        })
    });
    
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'OpenAI API request failed');
    }
    
    const data = await response.json();
    const content = data.choices[0].message.content;
    
    // Parse JSON response
    return parseAIResponse(content);
}

/**
 * Call Anthropic Claude API
 */
async function callAnthropic(prompt) {
    const apiKey = API_CONFIG.keys.anthropic;
    
    if (!apiKey || apiKey === 'YOUR_ANTHROPIC_API_KEY_HERE') {
        throw new Error('Anthropic API key not configured. Please add your API key in api-handler.js');
    }
    
    const response = await fetch(API_CONFIG.endpoints.anthropic, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
            model: API_CONFIG.models.anthropic,
            max_tokens: 2000,
            messages: [
                {
                    role: 'user',
                    content: prompt
                }
            ]
        })
    });
    
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Anthropic API request failed');
    }
    
    const data = await response.json();
    const content = data.content[0].text;
    
    return parseAIResponse(content);
}

/**
 * Call Google Gemini API
 */
async function callGemini(prompt) {
    const apiKey = API_CONFIG.keys.gemini;
    
    if (!apiKey || apiKey === 'YOUR_GEMINI_API_KEY_HERE') {
        throw new Error('Gemini API key not configured. Please add your API key in api-handler.js');
    }
    
    const url = `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
    
    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            contents: [{
                parts: [{
                    text: prompt
                }]
            }],
            generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 2000
            }
        })
    });
    
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Gemini API request failed');
    }
    
    const data = await response.json();
    
    // Check if response has candidates
    if (!data.candidates || data.candidates.length === 0) {
        throw new Error('No response generated from Gemini API');
    }
    
    const content = data.candidates[0].content.parts[0].text;
    
    return parseAIResponse(content);
}

/**
 * Parse AI response and extract JSON
 * @param {string} content - Raw response from AI
 * @returns {object} - Parsed JSON object
 */
function parseAIResponse(content) {
    try {
        // Remove markdown code blocks if present
        let cleanContent = content.trim();
        
        // Remove ```json and ``` if present
        if (cleanContent.startsWith('```json')) {
            cleanContent = cleanContent.replace(/```json\n?/, '').replace(/\n?```$/, '');
        } else if (cleanContent.startsWith('```')) {
            cleanContent = cleanContent.replace(/```\n?/, '').replace(/\n?```$/, '');
        }
        
        // Parse JSON
        const parsed = JSON.parse(cleanContent);
        
        // Validate structure
        if (!parsed.plaintiff_rules || !parsed.defendant_rules || !parsed.conclusion) {
            throw new Error('Invalid response structure');
        }
        
        return parsed;
    } catch (error) {
        console.error('Failed to parse AI response:', content);
        throw new Error('Failed to parse AI response. Please try again.');
    }
}

/**
 * Mock function for testing without API key
 * Remove this in production
 */
function getMockResponse() {
    return {
        plaintiff_rules: [
            {
                section: "IPC Section 323",
                title: "Punishment for voluntarily causing hurt",
                description: "Whoever, except in the case provided for by section 334, voluntarily causes hurt, shall be punished with imprisonment of either description for a term which may extend to one year, or with fine which may extend to one thousand rupees, or with both.",
                relevance: "If the plaintiff was assaulted and suffered injuries, this section applies to hold the defendant liable for causing physical harm."
            },
            {
                section: "IPC Section 351",
                title: "Assault",
                description: "Whoever makes any gesture, or any preparation intending or knowing it to be likely that such gesture or preparation will cause any person present to apprehend that he who makes that gesture or preparation is about to use criminal force to that person.",
                relevance: "The act of assault itself, regardless of actual physical harm, can be prosecuted under this section."
            }
        ],
        defendant_rules: [
            {
                section: "IPC Section 96",
                title: "Right of private defense",
                description: "Nothing is an offense which is done in the exercise of the right of private defense.",
                relevance: "If the defendant can prove they acted in self-defense, this section may provide a valid defense against the charges."
            },
            {
                section: "IPC Section 79",
                title: "Act done by a person justified, or by mistake of fact believing himself justified by law",
                description: "Nothing is an offense which is done by any person who is justified by law, or who by reason of a mistake of fact and not by reason of a mistake of law in good faith, believes himself to be justified by law, in doing it.",
                relevance: "If the defendant believed their actions were legally justified, this may serve as a defense."
            }
        ],
        conclusion: {
            summary: "This case involves allegations of physical assault with claims of injury by the plaintiff against the defendant.",
            analysis: "Based on the facts presented, the plaintiff has grounds to pursue charges under IPC Sections 323 and 351 if physical harm and assault can be proven. However, the defendant may have valid defenses under Sections 96 and 79 if they can demonstrate self-defense or justifiable belief in their actions.",
            likely_outcome: "The outcome depends heavily on the evidence presented. If witnesses confirm unprovoked assault and medical records show injuries, the plaintiff's case is stronger. If the defendant can prove they acted in self-defense or under reasonable belief of threat, their defense may succeed.",
            key_factors: [
                "Medical evidence of injuries sustained by the plaintiff",
                "Witness testimonies confirming the sequence of events",
                "Evidence of provocation or threat to the defendant",
                "Prior relationship between parties and any history of conflict"
            ],
            recommendations: "Both parties should gather all available evidence including medical records, witness statements, and any video/audio recordings. The plaintiff should document all injuries, while the defendant should prepare evidence supporting their claim of self-defense or justification."
        }
    };
}

// For testing purposes - checks if API is configured
function isAPIConfigured() {
    const provider = API_CONFIG.provider;
    const apiKey = API_CONFIG.keys[provider];
    return apiKey && apiKey !== `YOUR_${provider.toUpperCase()}_API_KEY_HERE`;
}