# Purpose: Serve the static web app using Nginx for production-like local running.
FROM nginx:alpine

# Copy all files to Nginx html directory.
COPY . /usr/share/nginx/html

# Expose port 80.
EXPOSE 80