# Stage 1: Build
FROM node:24-alpine AS build
WORKDIR /app

ARG VITE_USER_API_URL=http://localhost:5066
ARG VITE_MENU_API_URL=http://localhost:5067
ENV VITE_USER_API_URL=$VITE_USER_API_URL
ENV VITE_MENU_API_URL=$VITE_MENU_API_URL

COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Run
FROM nginx:1.29-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
