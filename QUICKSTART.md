# Quick Start Guide

## Getting Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open in Browser
Navigate to `http://localhost:5173`

## First Steps in the App

1. **Add Your First Agent**
   - Click the "Add Agent" button
   - Fill in agent details (name, description, capabilities)
   - Click "Add Agent" to save

2. **Activate an Agent**
   - Click the "Activate" button on an agent card
   - Active agents will appear in the chat interface header

3. **Start Chatting**
   - Type a message in the chat input
   - Press Enter or click "Send"
   - Watch as your active agents respond!

## Example Agents to Try

### Data Analyst Agent
- **Name**: DataBot
- **Description**: Specializes in data analysis and visualization
- **Capabilities**: Data Processing, Statistical Analysis, Visualization

### Code Assistant Agent
- **Name**: CodeHelper
- **Description**: Helps with programming questions and code review
- **Capabilities**: Code Review, Debugging, Best Practices

### Research Agent
- **Name**: ResearchAI
- **Description**: Conducts research and provides detailed information
- **Capabilities**: Web Research, Summarization, Fact Checking

## Tips

- **Multiple Agents**: Activate multiple agents to see different perspectives
- **Agent Status**: Use status indicators to show availability
- **Capabilities**: Add specific capabilities to define what each agent can do
- **Staggered Responses**: Agents respond one after another for better readability

## Troubleshooting

### Port Already in Use
If port 5173 is in use, Vite will automatically try the next available port.

### Dependencies Not Installing
Make sure you have Node.js v18 or higher installed:
```bash
node --version
```

### Build Issues
Clear the cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

- Integrate with actual AI services (OpenAI, Anthropic, etc.)
- Add persistent storage (localStorage, database)
- Implement agent-to-agent communication
- Add more advanced features from the README

Happy chatting with your agents! 🤖

