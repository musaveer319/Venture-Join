import sqlite3

# Simulate received form data (for testing without web server)
name = input("Name: ")
email = input("Email: ")
message = input("Message: ")

# Save to SQLite database
conn = sqlite3.connect('contact.db')
cur = conn.cursor()
cur.execute("""
    CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT,
        message TEXT
    )
""")
cur.execute("INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)", (name, email, message))
conn.commit()
conn.close()

print("Saved successfully.")
