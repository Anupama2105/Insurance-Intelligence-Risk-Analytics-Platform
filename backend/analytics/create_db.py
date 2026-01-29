import MySQLdb
import os
import environ

# Load .env
env = environ.Env()
environ.Env.read_env(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), '.env'))

def create_db():
    try:
        # Connect without DB name
        db = MySQLdb.connect(
            host=env('DB_HOST'),
            user=env('DB_USER'),
            passwd=env('DB_PASSWORD'),
            port=int(env('DB_PORT'))
        )
        cursor = db.cursor()
        db_name = env('DB_NAME')
        # Use backticks for DB name with space
        cursor.execute(f"CREATE DATABASE IF NOT EXISTS `{db_name}`")
        print(f"Database `{db_name}` created or already exists.")
        db.close()
    except Exception as e:
        print(f"Error creating database: {e}")

if __name__ == "__main__":
    create_db()
