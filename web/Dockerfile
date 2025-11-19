FROM node:18
WORKDIR /app
COPY package.json .
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["npx","next","start","-p","3000"]
