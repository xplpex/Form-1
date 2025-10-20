# Use uma imagem base do Nginx para servir arquivos estáticos
FROM nginx:alpine

# Copie os arquivos do projeto para o diretório padrão do Nginx
COPY . /usr/share/nginx/html/

# Exponha a porta 80
EXPOSE 80

# O Nginx já está configurado para iniciar automaticamente
CMD ["nginx", "-g", "daemon off;"]