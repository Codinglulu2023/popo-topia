#!/bin/bash

# Update dependencies with the latest versions we specified
echo "Installing updated dependencies..."
npm install

# Kill any running Next.js server
echo "Killing any running Next.js server..."
pkill -f "node.*next"

# Remove node_modules/.cache to clear any cached files
echo "Clearing cache..."
rm -rf node_modules/.cache

# Wait a moment to ensure provesses are fully terminated
sleep 2

# Run the development server
echo "Starting development server..."
npm run dev