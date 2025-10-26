# Use uma imagem base oficial do Node.js
FROM node:18-alpine

# Crie e defina o diretório de trabalho
WORKDIR /usr/src/app

# Copie os arquivos de dependência e instale
COPY package*.json ./
RUN npm install

# Copie o resto do código da aplicação
COPY . .

# Expõe a porta que a aplicação vai rodar
EXPOSE 3000

# Comando para rodar a aplicação
CMD [ "node", "server.js" ]
