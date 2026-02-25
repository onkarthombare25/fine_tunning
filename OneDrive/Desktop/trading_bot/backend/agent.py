import os
from langchain.agents import initialize_agent, Tool, AgentType
from langchain_mistralai import ChatMistralAI
from langchain_community.tools.tavily_search import TavilySearchResults
import yfinance as yf
from dotenv import load_dotenv

load_dotenv()

# 1. Setup LLM
llm = ChatMistralAI(model="mistral-large-latest", temperature=0) # Temperature 0 for factual accuracy

# 2. Define Tools
def get_stock_price(ticker: str) -> str:
    """Get the current stock price for a given ticker symbol."""
    try:
        stock = yf.Ticker(ticker)
        data = stock.history(period="1d")
        if data.empty:
            return "Stock not found."
        current_price = data['Close'].iloc[-1]
        return f"{ticker} current price is ${current_price:.2f}"
    except Exception as e:
        return f"Error fetching price: {str(e)}"

def search_news(query: str) -> str:
    """Search the internet for recent news and sentiment about a stock."""
    try:
        tavily = TavilySearchResults(max_results=3)
        results = tavily.invoke(query)
        return str(results)
    except Exception as e:
        return f"Error searching news: {str(e)}"

tools = [
    Tool(
        name="Stock Price",
        func=get_stock_price,
        description="Useful for when you need to find the current price of a stock. Input should be a ticker symbol (e.g., AAPL)."
    ),
    Tool(
        name="Web Search",
        func=search_news,
        description="Useful for when you need to answer questions about current events, news, or sentiment regarding a stock."
    )
]

# 3. Initialize Agent
# SYSTEM PROMPT IS CRITICAL FOR SAFETY
system_prompt = """
You are a Financial Research Assistant. 
1. Your goal is to analyze stocks based on data and news.
2. ALWAYS use the tools provided to get real data before answering.
3. NEVER give specific financial advice (e.g., "You should buy this").
4. Instead, say "Data suggests...", "Sentiment is positive...", or "Risks include...".
5. Always include a disclaimer: "This is not financial advice."
6. Be concise and professional.
"""

agent = initialize_agent(
    tools, 
    llm, 
    agent=AgentType.ZERO_SHOT_REACT_DESCRIPTION, 
    verbose=True,
    agent_kwargs={"prefix": system_prompt}
)

def run_agent_query(query: str):
    try:
        response = agent.run(query)
        return response
    except Exception as e:
        return f"Error processing request: {str(e)}"