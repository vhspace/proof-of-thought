FROM node:22-slim

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts

COPY dashboard/package.json dashboard/package-lock.json dashboard/
RUN cd dashboard && npm ci

COPY src/ src/
COPY tsconfig.json ./
COPY dashboard/ dashboard/

RUN cd dashboard && npm run build

EXPOSE 3000 3001

COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

CMD ["/docker-entrypoint.sh"]
