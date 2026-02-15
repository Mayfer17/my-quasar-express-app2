FROM node:20-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .

RUN mkdir -p logs

EXPOSE 3000
CMD ["node","server.js"]
