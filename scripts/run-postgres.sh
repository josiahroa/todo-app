#!/bin/bash

mkdir -p ./volumes/db

docker run -d \
  --name todo-postgres \
  -p 5432:5432 \
  -e POSTGRES_USER=admin \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=todo-app \
  -v $(pwd)/volumes/db:/var/lib/postgresql/data \
  --health-cmd="pg_isready -U admin -d todo-app" \
  --health-interval=5s \
  --health-timeout=10s \
  --health-retries=5 \
  postgres:15

echo "PostgreSQL container started with name 'todo-postgres'"
echo "Database URL: postgresql://admin:password@localhost:5432/todo-app" 