// prompts.js - Prompt Engineering for Legal Case Analysis

/**
 * System prompt that defines the AI's role and behavior
 */
const SYSTEM_PROMPT = `You are an expert legal analyst specializing in the Indian Penal Code (IPC). Your role is to analyze case details and provide objective, balanced legal analysis.

Your responsibilities:
1. Identify applicable IPC sections for both parties involved
2. Provide fair analysis without bias towards either party
3. Base conclusions on facts and legal principles
4. Present rules that support each side separately
5. Give a balanced conclusion based on the applicable laws

Important guidelines:
- Be objective and neutral
- Only cite actual IPC sections (do not make up laws)
- Consider both sides of the case equally
- Provide clear explanations for each rule cited
- Format your response as valid JSON`;

/**
 * Creates the main analysis prompt with the case details
 * @param {string} caseDetails - The case description provided by user
 * @returns {string} - Complete prompt for analysis
 */
function createAnalysisPrompt(caseDetails) {
    return `${SYSTEM_PROMPT}

Analyze the following case and provide a comprehensive legal analysis:

CASE DETAILS:
${caseDetails}

REQUIRED OUTPUT FORMAT (Strict JSON):
{
    "plaintiff_rules": [
        {
            "section": "IPC Section XXX",
            "title": "Title of the section",
            "description": "Detailed explanation of how this section applies to support the plaintiff's case",
            "relevance": "Why this rule is relevant to this specific case"
        }
    ],
    "defendant_rules": [
        {
            "section": "IPC Section XXX",
            "title": "Title of the section",
            "description": "Detailed explanation of how this section applies to support the defendant's case",
            "relevance": "Why this rule is relevant to this specific case"
        }
    ],
    "conclusion": {
        "summary": "Brief overview of the case from legal perspective",
        "analysis": "Detailed analysis weighing both sides",
        "likely_outcome": "Based on the applicable laws, which side has stronger legal standing and why",
        "key_factors": ["Factor 1", "Factor 2", "Factor 3"],
        "recommendations": "Suggestions for both parties"
    }
}

IMPORTANT INSTRUCTIONS:
1. List at least 2-5 IPC sections for each side (plaintiff and defendant)
2. Only cite real IPC sections - do not fabricate laws
3. Provide detailed explanations for each section
4. Be balanced and objective in your analysis
5. The conclusion should favor the side with stronger legal standing based on facts
6. Return ONLY valid JSON, no additional text or markdown
7. If certain IPC sections don't apply, explain what general principles apply

Begin your analysis now:`;
}

/**
 * Validates if the case input is sufficient for analysis
 * @param {string} caseDetails - The case description
 * @returns {object} - {valid: boolean, message: string}
 */
function validateCaseInput(caseDetails) {
    if (!caseDetails || caseDetails.trim().length < 50) {
        return {
            valid: false,
            message: "Please provide more detailed case information (at least 50 characters)"
        };
    }

    // Check if basic case elements are present
    const hasBasicInfo = caseDetails.toLowerCase().includes('plaintiff') || 
                        caseDetails.toLowerCase().includes('defendant') ||
                        caseDetails.toLowerCase().includes('case') ||
                        caseDetails.toLowerCase().includes('incident');

    if (!hasBasicInfo) {
        return {
            valid: false,
            message: "Please include information about the parties involved (plaintiff/defendant) and the incident"
        };
    }

    return {
        valid: true,
        message: "Input is valid"
    };
}

/**
 * Alternative prompt for cases that need clarification
 */
function createClarificationPrompt(caseDetails) {
    return `As a legal analyst, I need to analyze this case: "${caseDetails}"

However, the case details seem incomplete. Please provide:
1. What specific information is missing?
2. What assumptions should I make to proceed with analysis?
3. Can you still provide a preliminary analysis based on available information?

Respond in JSON format with: {missing_info: [], assumptions: [], preliminary_analysis: {}}`;
}

// Export functions for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        SYSTEM_PROMPT,
        createAnalysisPrompt,
        validateCaseInput,
        createClarificationPrompt
    };
}