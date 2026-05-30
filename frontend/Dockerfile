# Etapa 1: Build (Compilarea aplicatiei React)
FROM node:18-alpine as build
WORKDIR /app

COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

COPY . .
# Setam URL-ul backend-ului sa fie gol pentru ca Nginx Proxy Manager va rula totul pe acelasi domeniu
ENV REACT_APP_BACKEND_URL=""
RUN yarn build

# Etapa 2: Serve (Nginx)
FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
# Configurare Nginx speciala pentru React Router (Sa nu dea eroare 404 la refresh)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
