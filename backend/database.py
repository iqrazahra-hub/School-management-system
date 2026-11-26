import sqlite3
from werkzeug.security import generate_password_hash

DATABASE = "LoginDB.db"


def get_connection():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection


def create_database():

    connection = get_connection()

    cursor = connection.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS Users (
            Id INTEGER PRIMARY KEY AUTOINCREMENT,
            Username VARCHAR(100) UNIQUE NOT NULL,
            PasswordHash VARCHAR(255) NOT NULL
        )
    """)

    cursor.execute("SELECT COUNT(*) FROM Users")

    count = cursor.fetchone()[0]

    if count == 0:

        users = [
            ("iqra", generate_password_hash("iqra123")),
            ("admin", generate_password_hash("admin123"))
        ]

        cursor.executemany(
            "INSERT INTO Users (Username, PasswordHash) VALUES (?, ?)",
            users
        )

    connection.commit()

    connection.close()


def get_user(username):

    connection = get_connection()

    cursor = connection.cursor()

    cursor.execute(
        "SELECT * FROM Users WHERE Username = ?",
        (username,)
    )

    user = cursor.fetchone()

    connection.close()

    return user