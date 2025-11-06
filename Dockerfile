FROM node:22.17.1-bookworm-slim

RUN apt-get update; \
    apt-get install --no-install-recommends --no-install-suggests -q -y \
        procps \
        ; \
    apt-get autoremove -y; \
    apt-get clean; \
    rm -rf \
        /var/cache/apt/archives \
        /var/cache/ldconfig/* \
        /var/lib/apt/lists/* \
        /var/log/alternatives.log \
        /var/log/apt/* \
        /var/log/dpkg.log

WORKDIR /app

COPY package*.json ./
COPY .npmrc ./

ARG NPM_TOKEN
RUN npm install

COPY . .

RUN npm run build

CMD [ "npm", "run", "start:prod" ]
