import os
import dj_database_url

print("DATABASE_URL:", os.environ.get('DATABASE_URL', 'Not set'))
print("PGUSER:", os.environ.get('PGUSER', 'Not set'))  
print("PGPASSWORD:", os.environ.get('PGPASSWORD', 'Not set'))
print("PGHOST:", os.environ.get('PGHOST', 'Not set'))
print("PGPORT:", os.environ.get('PGPORT', 'Not set'))
print("PGDATABASE:", os.environ.get('PGDATABASE', 'Not set'))

if os.environ.get('DATABASE_URL'):
    try:
        parsed = dj_database_url.parse(os.environ.get('DATABASE_URL'))
        print("Parsed DATABASE_URL:", parsed)
    except Exception as e:
        print("Error parsing DATABASE_URL:", e)