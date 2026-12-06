FROM node:20-trixie AS build
WORKDIR /app

ARG NODE_EXTRA_CA_CERTS
COPY package*.json ./
RUN npm ci --include=dev

COPY . .
RUN npm run docs:build

FROM nginx:trixie AS runtime
COPY --from=build /app/docs/.vitepress/dist /usr/share/nginx/html
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
