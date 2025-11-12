// script.js - Main application logic

// DOM elements
const caseInput = document.getElementById('caseInput');
const analyzeBtn = document.getElementById('analyzeBtn');
const resultsSection = document.getElementById('resultsSection');
const errorSection = document.getElementById('errorSection');
const errorMessage = document.getElementById('errorMessage');
const plaintiffRules = document.getElementById('plaintiffRules');
const defendantRules = document.getElementById('defendantRules');
const conclusion = document.getElementById('conclusion');

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    analyzeBtn.addEventListener('click', handleAnalyze);
    
    // Allow Enter + Ctrl to submit
    caseInput.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            handleAnalyze();
        }
    });
});

/**
 * Main analysis handler
 */
async function handleAnalyze() {
    const caseDetails = caseInput.value.trim();
    
    // Validate input
    const validation = validateCaseInput(caseDetails);
    if (!validation.valid) {
        showError(validation.message);
        return;
    }
    
    // Hide previous results and errors
    hideError();
    hideResults();
    
    // Show loading state
    setLoadingState(true);
    
    try {
        // Create the analysis prompt
        const prompt = createAnalysisPrompt(caseDetails);
        
        // Call AI API (or use mock for testing)
        let analysisResult;
        
        if (isAPIConfigured()) {
            // Use actual API
            analysisResult = await analyzeCaseWithAI(prompt);
        } else {
            // Use mock data for testing
            console.warn('API not configured. Using mock data for demonstration.');
            await delay(2000); // Simulate API call
            analysisResult = getMockResponse();
        }
        
        // Display results
        displayResults(analysisResult);
        
    } catch (error) {
        console.error('Analysis error:', error);
        showError(error.message || 'An error occurred during analysis. Please try again.');
    } finally {
        setLoadingState(false);
    }
}

/**
 * Display analysis results in the UI
 */
function displayResults(data) {
    // Display plaintiff rules
    plaintiffRules.innerHTML = formatRules(data.plaintiff_rules);
    
    // Display defendant rules
    defendantRules.innerHTML = formatRules(data.defendant_rules);
    
    // Display conclusion
    conclusion.innerHTML = formatConclusion(data.conclusion);
    
    // Show results section
    showResults();
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * Format rules for display
 */
function formatRules(rules) {
    if (!rules || rules.length === 0) {
        return '<p>No applicable rules found.</p>';
    }
    
    let html = '<ul>';
    
    rules.forEach(rule => {
        html += `
            <li>
                <div class="rule-section"><strong>${escapeHtml(rule.section)}</strong> - ${escapeHtml(rule.title)}</div>
                <div class="rule-description">
                    <strong>Description:</strong> ${escapeHtml(rule.description)}
                </div>
                <div class="rule-description">
                    <strong>Relevance:</strong> ${escapeHtml(rule.relevance)}
                </div>
            </li>
        `;
    });
    
    html += '</ul>';
    return html;
}

/**
 * Format conclusion for display
 */
function formatConclusion(conclusionData) {
    let html = `
        <div style="margin-bottom: 20px;">
            <h4 style="color: #1e3c72; margin-bottom: 10px;">Summary</h4>
            <p>${escapeHtml(conclusionData.summary)}</p>
        </div>
        
        <div style="margin-bottom: 20px;">
            <h4 style="color: #1e3c72; margin-bottom: 10px;">Analysis</h4>
            <p>${escapeHtml(conclusionData.analysis)}</p>
        </div>
        
        <div style="margin-bottom: 20px;">
            <h4 style="color: #1e3c72; margin-bottom: 10px;">Likely Outcome</h4>
            <p>${escapeHtml(conclusionData.likely_outcome)}</p>
        </div>
    `;
    
    if (conclusionData.key_factors && conclusionData.key_factors.length > 0) {
        html += `
            <div style="margin-bottom: 20px;">
                <h4 style="color: #1e3c72; margin-bottom: 10px;">Key Factors</h4>
                <ul style="list-style-type: disc; padding-left: 20px;">
                    ${conclusionData.key_factors.map(factor => 
                        `<li style="margin-bottom: 5px;">${escapeHtml(factor)}</li>`
                    ).join('')}
                </ul>
            </div>
        `;
    }
    
    if (conclusionData.recommendations) {
        html += `
            <div>
                <h4 style="color: #1e3c72; margin-bottom: 10px;">Recommendations</h4>
                <p>${escapeHtml(conclusionData.recommendations)}</p>
            </div>
        `;
    }
    
    return html;
}

/**
 * UI Helper Functions
 */
function setLoadingState(isLoading) {
    analyzeBtn.disabled = isLoading;
    const btnText = analyzeBtn.querySelector('.btn-text');
    const btnLoader = analyzeBtn.querySelector('.btn-loader');
    
    if (isLoading) {
        btnText.style.display = 'none';
        btnLoader.style.display = 'inline-block';
    } else {
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';
    }
}

function showResults() {
    resultsSection.style.display = 'block';
}

function hideResults() {
    resultsSection.style.display = 'none';
}

function showError(message) {
    errorMessage.textContent = message;
    errorSection.style.display = 'block';
    
    // Auto-hide after 5 seconds
    setTimeout(hideError, 5000);
}

function hideError() {
    errorSection.style.display = 'none';
}

/**
 * Utility function to escape HTML and prevent XSS
 */
function escapeHtml(unsafe) {
    if (!unsafe) return '';
    return unsafe
        .toString()
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

/**
 * Utility function to create delay (for mock API)
 */
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Initialize any necessary setup
 */
function init() {
    console.log('Judiciary Case Analyzer initialized');
    
    // Check if API is configured
    if (!isAPIConfigured()) {
        console.warn('⚠️ API not configured. The app will use mock data.');
        console.log('To use a real AI API, please:');
        console.log('1. Open api-handler.js');
        console.log('2. Add your API key in the API_CONFIG object');
        console.log('3. Choose your provider (openai, anthropic, or gemini)');
    }
}

// Run initialization
init();