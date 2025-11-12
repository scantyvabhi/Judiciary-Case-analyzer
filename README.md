# Judiciary Case Analyzer

An AI-powered web application that analyzes legal cases and suggests relevant IPC (Indian Penal Code) rules for both plaintiff and defendant sides.

## 🚀 Features

- **Case Analysis**: Input case details and get comprehensive legal analysis
- **IPC Rule Suggestions**: Get relevant IPC sections for both parties
- **Balanced Conclusion**: AI provides objective conclusions based on legal principles
- **Multiple AI Provider Support**: Works with OpenAI, Anthropic Claude, or Google Gemini
- **User-Friendly Interface**: Clean, professional design with responsive layout

## 📁 File Structure

```
judiciary-chatbot/
│
├── index.html          # Main HTML structure
├── styles.css          # Styling and layout
├── script.js           # Main application logic
├── prompts.js          # Prompt engineering templates
├── api-handler.js      # AI API integration
└── README.md           # This file
```

## 🛠️ Setup Instructions

### Step 1: Get API Key

Choose one of these AI providers and get an API key:

**Option 1: OpenAI (Recommended)**
1. Go to https://platform.openai.com/
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key

**Option 2: Anthropic Claude**
1. Go to https://console.anthropic.com/
2. Sign up or log in
3. Get your API key from the dashboard
4. Copy the key

**Option 3: Google Gemini**
1. Go to https://makersuite.google.com/app/apikey
2. Sign in with Google account
3. Create an API key
4. Copy the key

### Step 2: Configure API

1. Open `api-handler.js` in a text editor
2. Find the `API_CONFIG` object at the top
3. Replace `YOUR_OPENAI_API_KEY_HERE` with your actual API key
4. Set the `provider` to match your choice ('openai', 'anthropic', or 'gemini')

Example:
```javascript
const API_CONFIG = {
    provider: 'openai',  // Change this to your provider
    
    keys: {
        openai: 'sk-proj-abc123...',  // Put your actual key here
        anthropic: 'YOUR_ANTHROPIC_API_KEY_HERE',
        gemini: 'YOUR_GEMINI_API_KEY_HERE'
    },
    // ... rest of config
};
```

### Step 3: Run the Application

**Method 1: Using Live Server (Recommended for Development)**
1. Install VS Code
2. Install "Live Server" extension
3. Right-click on `index.html`
4. Select "Open with Live Server"

**Method 2: Using Python HTTP Server**
```bash
# Python 3
python -m http.server 8000

# Then open: http://localhost:8000
```

**Method 3: Using Node.js HTTP Server**
```bash
# Install http-server globally
npm install -g http-server

# Run in project directory
http-server

# Then open: http://localhost:8080
```

**Method 4: Double-click HTML file**
- Simply double-click `index.html` to open in browser
- ⚠️ Note: Some browsers may block API calls due to CORS when opening directly

## 📝 How to Use

1. **Enter Case Details**: Describe the case in the textarea including:
   - Parties involved (plaintiff and defendant)
   - Nature of the dispute
   - Key facts and circumstances
   - Date and location
   - Any evidence or witnesses

2. **Click Analyze**: Press the "Analyze Case" button

3. **Review Results**: The application will display:
   - IPC rules supporting the plaintiff
   - IPC rules supporting the defendant
   - A comprehensive legal conclusion

## 🎯 Example Case Input

```
A plaintiff claims that the defendant assaulted them on 15th March 2024 
at their workplace, causing physical injuries. The incident occurred during 
a heated argument over a work-related matter. There were two witnesses present 
who saw the defendant push the plaintiff, causing them to fall and injure 
their arm. The plaintiff has medical records showing a fractured arm and 
bruising. The defendant claims they acted in self-defense after the plaintiff 
threatened them verbally and approached them in an aggressive manner.
```

## 🧪 Testing Without API Key

The application includes mock data for testing purposes. If you don't configure an API key, it will automatically use sample responses to demonstrate functionality.

To test:
1. Simply open the application without configuring an API key
2. Enter any case details
3. Click "Analyze Case"
4. You'll see sample results with mock IPC sections

## 🔧 Customization

### Modifying the Prompt

To change how the AI analyzes cases, edit `prompts.js`:
- Modify `SYSTEM_PROMPT` to change AI behavior
- Update `createAnalysisPrompt()` to change the analysis structure
- Add validation in `validateCaseInput()` for specific requirements

### Changing the UI

To modify the appearance, edit `styles.css`:
- Change colors in the gradient and theme
- Modify spacing and layout
- Add animations or transitions

### Adding Features

To add new features, modify `script.js`:
- Add new sections in `displayResults()`
- Create additional analysis types
- Add export functionality (PDF, Word, etc.)

## ⚠️ Important Notes

1. **API Costs**: AI API calls may incur costs. Check your provider's pricing
2. **Rate Limits**: Free tiers have rate limits. Implement rate limiting if needed
3. **Legal Disclaimer**: This is an educational tool. Always consult qualified legal professionals for actual cases
4. **Data Privacy**: Case details are sent to the AI provider. Don't input sensitive real case information
5. **IPC Accuracy**: The AI may sometimes cite incorrect sections. Always verify with official IPC documentation

## 🚨 Troubleshooting

### "API key not configured" error
- Check that you've replaced the placeholder in `api-handler.js`
- Ensure the key is within quotes
- Verify the provider name matches

### CORS errors
- Use a local server instead of opening HTML directly
- Check browser console for specific error messages

### No results showing
- Open browser console (F12) to check for errors
- Verify API key is valid and has credits
- Check internet connection

### Slow responses
- AI APIs can take 5-15 seconds to respond
- Check your internet connection
- Verify API provider status

## 📚 Resources

- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Anthropic Claude API Docs](https://docs.anthropic.com/)
- [Google Gemini API Docs](https://ai.google.dev/docs)
- [Indian Penal Code](https://www.indiacode.nic.in/)

## 🤝 Contributing

This is a mini project. Feel free to:
- Add more features
- Improve prompt engineering
- Enhance the UI/UX
- Add more legal frameworks

## 📄 License

This project is for educational purposes. Use responsibly.

---

**Disclaimer**: This tool is for educational and demonstration purposes only. It should not be used as a substitute for professional legal advice. Always consult qualified legal professionals for actual legal matters.