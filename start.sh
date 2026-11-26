#!/bin/bash

# Ensure MySQL (Homebrew instance with ai_interview_platform database) is running on port 3307
if ! lsof -i :3307 >/dev/null 2>&1; then
  echo "Starting MySQL instance on port 3307..."
  /opt/homebrew/opt/mysql/bin/mysqld --port=3307 --socket=/tmp/mysql_brew.sock --datadir=/opt/homebrew/var/mysql --mysqlx=0 &
  sleep 2
fi

echo "AI Interview Platform services are ready!"
echo "Backend:  http://localhost:5001"
echo "Frontend: http://localhost:5500"

# Run backend and frontend concurrently
(cd backend && npm run dev) &
npx --yes serve frontend -p 5500
