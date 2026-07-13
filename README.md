# Task Manager (QA Testing Practice)

A simple full-stack web application designed for QA testing practice (Selenium, Playwright, API Testing).

## Features
- **Backend:** Python FastAPI, SQLite, JWT Authentication
- **Frontend:** Plain HTML/CSS/JS (no framework)
- **Data:** 10 seeded sample tasks

## Prerequisites
- Python 3.8+

## Setup & Run Locally

1. **Install Dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Seed the Database (Optional but recommended):**
   ```bash
   python seed.py
   ```

3. **Start the Application:**
   ```bash
   uvicorn main:app --reload
   ```

4. **Access the App:**
   - **Web UI:** http://localhost:8000
   - **Swagger Docs (OpenAPI):** http://localhost:8000/docs
   
## Authentication for testing
Any non-empty username/password will work for the login page and generate a valid JWT token.

## Testing Selectors
The frontend uses standard `data-testid` attributes on interactive elements to make automation testing easy.
Examples:
- `data-testid="login-username"`
- `data-testid="add-task-button"`
- `data-testid="task-row-{id}"`
