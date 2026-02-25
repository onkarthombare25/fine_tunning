# Navigate to backend
cd stock-ai-agent/backend

# Create virtual environment (recommended)
python -m venv venv
# Activate it:
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the server
python main.py


# Navigate to frontend
cd stock-ai-agent/frontend

# Install dependencies
npm install

# Run the development server
npm run dev