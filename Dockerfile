FROM node:24-alpine

WORKDIR /app

COPY package.json package-lock.json prisma.config.mjs ./
COPY prisma ./prisma

RUN npm ci

COPY . .

EXPOSE 4001

CMD ["sh", "-c", "npx prisma migrate deploy && node src/server.js"]