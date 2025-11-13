FROM node:20-alpine
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci || npm install
COPY . .
RUN npm run build
EXPOSE 4173
CMD ["node", "./node_modules/vite/bin/vite.js", "preview", "--port", "4173", "--strictPort"]
