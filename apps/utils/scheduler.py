from apscheduler.schedulers.asyncio import AsyncIOScheduler
from datetime import datetime

# In a real app, this connects to the DB and checks timestamps
def mock_notification_job():
    print(f"[{datetime.now()}] [CRON] Scanning Active Plans for Routine Matches...")
    # Select * from plans where current_time matches routine time_of_day mapping
    # Notify patient: "Time for your Morning routine: Apply Amla oil"
    pass

def mock_renewal_job():
    print(f"[{datetime.now()}] [CRON] Scanning for Plans reaching end_date today...")
    # Send renewal alert
    pass

scheduler = AsyncIOScheduler()

def start_scheduler():
    # Notify every minute for demonstration (usually hourly or specifically mapped)
    scheduler.add_job(mock_notification_job, 'interval', minutes=1, id='routine_notifications', replace_existing=True)
    scheduler.add_job(mock_renewal_job, 'cron', hour=8, minute=0, id='renewal_notifications', replace_existing=True)
    scheduler.start()
    print("APScheduler Background Tasks Started successfully.")
