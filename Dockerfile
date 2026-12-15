# Etapa 1: compilar Angular 21 con Node.js
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install --no-audit --no-fund
COPY . .
RUN npm run build

# Etapa 2: servir solo el build con NGINX
FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist/pandiwi3d/browser/ /usr/share/nginx/html/
EXPOSE 80
