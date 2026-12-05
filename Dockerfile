FROM node:22-alpine AS dependencies
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM dependencies AS build
# Railway exposes variables to Docker builds only when declared as build arguments.
# These are public configuration, never credentials.
ARG APP_ENV=development
ARG DATABASE_DRIVER=postgres
ARG APP_URL=http://localhost:3000
ARG NEXT_PUBLIC_GA_MEASUREMENT_ID=G-6ZDFN6Z4QJ
ARG NEXT_PUBLIC_APP_URL
ARG SWAPS_ENABLED=true
ARG SWAP_PROVIDER=mock
ARG CUSTOM_SWAP_URL=https://faceswap-django.onrender.com/v2/faceswap_file/
ARG CUSTOM_SWAP_RESULT_HOSTS
COPY . .
# Git does not preserve an empty public directory.
RUN mkdir -p public
RUN npm run build

FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV HOSTNAME=0.0.0.0
COPY --from=build --chown=node:node /app/package.json /app/package-lock.json /app/tsconfig.json /app/next.config.ts /app/payload.config.ts ./
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/.next ./.next
COPY --from=build --chown=node:node /app/public ./public
COPY --from=build --chown=node:node /app/src ./src
COPY --from=build --chown=node:node /app/scripts ./scripts
COPY --from=build --chown=node:node /app/migrations ./migrations
RUN mkdir -p /app/.data && chown node:node /app/.data
USER node
EXPOSE 3000
CMD ["npm", "run", "start"]
