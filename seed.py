from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from main import DBTask, Base, SQLALCHEMY_DATABASE_URL

def seed_db():
    engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
    # Ensure tables exist
    Base.metadata.create_all(bind=engine)
    
    Session = sessionmaker(bind=engine)
    session = Session()

    # Check if we already have tasks
    if session.query(DBTask).count() > 0:
        print("Database already seeded!")
        return

    sample_tasks = [
        {"title": "Verify Login Page", "description": "Check if login works with valid credentials", "status": "todo", "priority": "high"},
        {"title": "Test Invalid Login", "description": "Ensure error message shows for wrong password", "status": "todo", "priority": "medium"},
        {"title": "Check API /health", "description": "Call GET /health and verify 200 OK", "status": "done", "priority": "low"},
        {"title": "Create Task Flow", "description": "E2E test for creating a new task", "status": "in-progress", "priority": "high"},
        {"title": "Delete Task validation", "description": "Verify task is removed from UI and DB", "status": "todo", "priority": "medium"},
        {"title": "Test empty task title", "description": "API should return 422 for empty title", "status": "todo", "priority": "low"},
        {"title": "Filter Tasks by status", "description": "Verify filter dropdown works correctly", "status": "in-progress", "priority": "medium"},
        {"title": "JWT Expiration check", "description": "Ensure token expires after 60 mins", "status": "todo", "priority": "high"},
        {"title": "Update Task priority", "description": "Change priority from low to high", "status": "done", "priority": "medium"},
        {"title": "Responsive UI check", "description": "Check layout on mobile width", "status": "todo", "priority": "low"}
    ]

    for t in sample_tasks:
        db_task = DBTask(**t)
        session.add(db_task)

    session.commit()
    print("Successfully seeded 10 tasks.")

if __name__ == "__main__":
    seed_db()
