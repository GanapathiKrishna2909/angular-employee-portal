# Stage 1: Build
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm ci --prefer-offline

# Copy source and build
COPY . .
RUN npm run build:prod

# Stage 2: Serve with Nginx
FROM nginx:1.25-alpine

# Remove default nginx config
RUN rm -rf /etc/nginx/conf.d/default.conf

# Copy nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built Angular app
COPY --from=builder /app/dist/angular-employee-portal /usr/share/nginx/html

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -qO- http://localhost:80/ || exit 1

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

// Updated: 2023-02-26

// Updated: 2023-02-27

// Updated: 2023-04-27

// Updated: 2023-08-30

// Updated: 2024-06-20

// Updated: 2024-08-14

// Updated: 2024-08-15

// Updated: 2024-08-21

// Updated: 2025-02-03

// Updated: 2025-02-20

// Updated: 2025-02-28

// Updated: 2025-03-18

// Updated: 2025-04-09
