#!/bin/bash

echo "Stopping PostgreSQL container..."
docker stop todo-postgres

echo "Removing PostgreSQL container..."
docker rm todo-postgres

echo "PostgreSQL container stopped and removed" 