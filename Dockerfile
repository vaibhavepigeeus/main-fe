FROM node:16.20.2 AS build
WORKDIR /app
ARG REACT_APP_API_URL
ARG REACT_APP_ENVIRONMENT
# hadolint ignore=DL3006
ARG REACT_APP_ENCRYPTION_KEY
ARG REACT_APP_IDLE_SESSION_TIMEOUT
ARG REACT_APP_IDLE_SESSION_WARNING_TIMEOUT
ARG REACT_APP_AZURE_CLIENT_ID
ARG REACT_APP_AZURE_TENANT_ID
ARG REACT_APP_AZURE_REDIRECT_URI
ARG REACT_APP_AZURE_SCOPE
ARG GENERATE_SOURCEMAP


ENV REACT_APP_API_URL=${REACT_APP_API_URL}
ENV REACT_APP_ENVIRONMENT=${REACT_APP_ENVIRONMENT}
# hadolint ignore=DL3006
ENV REACT_APP_ENCRYPTION_KEY=${REACT_APP_ENCRYPTION_KEY}
ENV REACT_APP_IDLE_SESSION_TIMEOUT=${REACT_APP_IDLE_SESSION_TIMEOUT}
ENV REACT_APP_IDLE_SESSION_WARNING_TIMEOUT=${REACT_APP_IDLE_SESSION_WARNING_TIMEOUT}
ENV REACT_APP_AZURE_CLIENT_ID=${REACT_APP_AZURE_CLIENT_ID}
ENV REACT_APP_AZURE_TENANT_ID=${REACT_APP_AZURE_TENANT_ID}
ENV REACT_APP_AZURE_REDIRECT_URI=${REACT_APP_AZURE_REDIRECT_URI}
ENV REACT_APP_AZURE_SCOPE=${REACT_APP_AZURE_SCOPE}
ENV GENERATE_SOURCEMAP=${GENERATE_SOURCEMAP}
## # hadolint ignore=DL3006 is used to ignore warning for secrets. 

## We want to make sure all the required build time arguments are supplied in the build command. 
RUN test -n "$REACT_APP_API_URL" || (echo "Error: REACT_APP_API_URL build-arg is required." && exit 1) && \
    test -n "$REACT_APP_ENVIRONMENT" || (echo "Error: REACT_APP_ENVIRONMENT build-arg is required." && exit 1) && \
    test -n "$REACT_APP_ENCRYPTION_KEY" || (echo "Error: REACT_APP_ENCRYPTION_KEY build-arg is required." && exit 1) && \
    test -n "$REACT_APP_IDLE_SESSION_TIMEOUT" || (echo "Error: REACT_APP_IDLE_SESSION_TIMEOUT build-arg is required." && exit 1) && \
    test -n "$REACT_APP_IDLE_SESSION_WARNING_TIMEOUT" || (echo "Error: REACT_APP_IDLE_SESSION_WARNING_TIMEOUT build-arg is required." && exit 1) && \
    test -n "$REACT_APP_AZURE_CLIENT_ID" || (echo "Error: REACT_APP_AZURE_CLIENT_ID build-arg is required." && exit 1) && \
    test -n "$REACT_APP_AZURE_TENANT_ID" || (echo "Error: REACT_APP_AZURE_TENANT_ID build-arg is required." && exit 1) && \
    test -n "$REACT_APP_AZURE_REDIRECT_URI" || (echo "Error: REACT_APP_AZURE_REDIRECT_URI build-arg is required." && exit 1) && \
    test -n "$REACT_APP_AZURE_SCOPE" || (echo "Error: REACT_APP_AZURE_SCOPE build-arg is required." && exit 1) && \
    test -n "$GENERATE_SOURCEMAP" || (echo "Error: GENERATE_SOURCEMAP build-arg is required." && exit 1) # Also added check for GENERATE_SOURCEMAP

COPY package.json ./
RUN npm install  --force
COPY . .
RUN npm run build-prod


FROM nginx:latest
COPY --from=build /app/build /usr/share/nginx/html
COPY ./docker_build/site.conf /etc/nginx/conf.d/default.conf
#COPY .docker_build/nginx.conf /etc/nginx/nginx.conf