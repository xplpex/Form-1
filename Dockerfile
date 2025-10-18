FROM nginx:alpine

# Copiar os arquivos do projeto para o diretório de publicação do NGINX
COPY . /usr/share/nginx/html/

# Expor a porta 80
EXPOSE 80

# Iniciar o NGINX
CMD ["nginx", "-g", "daemon off;"]