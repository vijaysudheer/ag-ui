#!/usr/bin/env python3
"""
Example AG-UI Protocol Agent Server

This is a minimal example showing how to implement an agent that:
1. Receives requests from the AG-UI frontend
2. Orchestrates multiple sub-agents (simulated here)
3. Returns responses using the AG-UI protocol with streaming

Usage:
    pip install flask flask-cors
    python example-agent-server.py
    
Then connect the UI to: http://localhost:8000/agent
"""

from flask import Flask, request, Response
from flask_cors import CORS
import json
import time

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend

def simulate_sub_agent_call(agent_name: str, task: str) -> str:
    """Simulate calling a sub-agent"""
    # In a real implementation, this would call actual sub-agents
    responses = {
        "researcher": f"Research results for: {task}",
        "analyzer": f"Analysis of: {task}",
        "summarizer": f"Summary: {task}"
    }
    return responses.get(agent_name, f"Response from {agent_name}")

def generate_response(messages: list, thread_id: str):
    """Generate streaming response following AG-UI protocol"""
    
    # Extract last user message
    last_message = messages[-1]['content'] if messages else "Hello"
    
    # Start the run
    yield f"data: {json.dumps({'type': 'run_started', 'thread_id': thread_id})}\n\n"
    
    # Start text message
    yield f"data: {json.dumps({'type': 'text_message_start'})}\n\n"
    
    # Simulate orchestrating multiple sub-agents
    response_parts = [
        "I'm orchestrating multiple sub-agents to help with your request...\n\n",
        "🤖 Calling ResearchAgent...\n",
        f"   ✓ {simulate_sub_agent_call('researcher', last_message)}\n\n",
        "🤖 Calling AnalyzerAgent...\n",
        f"   ✓ {simulate_sub_agent_call('analyzer', last_message)}\n\n",
        "🤖 Calling SummarizerAgent...\n",
        f"   ✓ {simulate_sub_agent_call('summarizer', last_message)}\n\n",
        "📊 Aggregating results from all agents...\n\n",
        f"Final response: I've coordinated with multiple specialized agents to process your request: '{last_message}'. "
        f"Each sub-agent contributed their expertise to provide you with a comprehensive answer."
    ]
    
    # Stream the response character by character
    for part in response_parts:
        for char in part:
            yield f"data: {json.dumps({'type': 'text_message_content', 'delta': char})}\n\n"
            time.sleep(0.01)  # Simulate processing time
    
    # End text message
    yield f"data: {json.dumps({'type': 'text_message_end'})}\n\n"
    
    # Finish the run
    yield f"data: {json.dumps({'type': 'run_finished', 'thread_id': thread_id})}\n\n"
    
    # Signal completion
    yield "data: [DONE]\n\n"

@app.route('/agent', methods=['POST'])
def agent():
    """AG-UI protocol endpoint"""
    try:
        data = request.json
        messages = data.get('messages', [])
        thread_id = data.get('thread_id', 'default-thread')
        stream = data.get('stream', True)
        
        print(f"Received request - Thread: {thread_id}, Messages: {len(messages)}")
        
        if stream:
            # Return streaming response
            return Response(
                generate_response(messages, thread_id),
                content_type='text/event-stream',
                headers={
                    'Cache-Control': 'no-cache',
                    'X-Accel-Buffering': 'no'
                }
            )
        else:
            # Non-streaming response (fallback)
            response_text = "I'm an orchestrator agent. Enable streaming for better experience!"
            return {
                "messages": [{"role": "assistant", "content": response_text}],
                "thread_id": thread_id
            }
    
    except Exception as e:
        print(f"Error: {e}")
        return {"error": str(e)}, 500

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return {"status": "healthy", "agent": "example-orchestrator"}

if __name__ == '__main__':
    print("🚀 Starting AG-UI Example Agent Server")
    print("📡 Endpoint: http://localhost:8000/agent")
    print("💡 Connect your UI to this endpoint!")
    print("-" * 50)
    app.run(host='0.0.0.0', port=8000, debug=True)

