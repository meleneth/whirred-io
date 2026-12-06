FROM node:20-trixie AS build
WORKDIR /app

ARG NODE_EXTRA_CA_CERTS
COPY package*.json ./
# npm can exit successfully after an incomplete install.
RUN npm ci --include=dev && test -x node_modules/.bin/vitepress

COPY . .
RUN npm run docs:build

FROM nginx:trixie AS runtime
COPY --from=build /app/docs/.vitepress/dist /usr/share/nginx/html
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
