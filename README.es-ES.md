

<p align="center"> 
    <img src=".github/logo.svg" width="200" alt="Outline Logo"> 
</p>

<h2 align="center">Outline Admin</h2>

Outline Admin es una interfaz web para la API de Outline Manager, que proporciona una interfaz de usuario simple y fácil de usar para administrar servidores VPN.

![Build](https://github.com/AmRo045/OutlineAdmin/actions/workflows/build.yml/badge.svg)
![CodeQL](https://github.com/AmRo045/OutlineAdmin/actions/workflows/github-code-scanning/codeql/badge.svg)
[![Docker Pulls](https://img.shields.io/docker/pulls/amro045/outline-admin.svg?maxAge=604800)](https://hub.docker.com/r/amro045/outline-admin/)

> [!NOTE]
> La versión anterior de este proyecto en PHP/Laravel se ha trasladado al repositorio
> [OutlineAdminLaravel](https://github.com/AmRo045/OutlineAdminLaravel).

## Tabla de contenido

1. [Características agregadas](#added-features)
    - [Claves de acceso dinámicas](#dynamic-access-keys)
    - [Verificación de estado](#health-check)
    - [Canales de notificación](#notification-channels)
    - [Fecha de expiración](#expiration-date)
    - [Etiquetas](#tags)
    - [Prefijo](#prefix)
2. [Instalación](#installation)
    - [Docker](#docker)
    - [Docker Compose](#docker-compose)
    - [NodeJS](#nodejs)
3. [Integración con Nginx](#nginx-integration)
3. [Actualización a la última versión](#updating-to-latest-version)
4. [Desarrollo](#development)
5. [Contraseña de administrador](#admin-password)
6. [Donación](#donation)
7. [Capturas de pantalla](#screenshots)

## Características agregadas

Las siguientes características se han agregado para ampliar la funcionalidad de la API de Outline Manager:

### Claves de acceso dinámicas

Las claves de acceso dinámicas (DAK) ofrecen una forma flexible de administrar las claves de acceso de Outline al crear, eliminar y actualizarlas dinámicamente según sea necesario. Esto permite actualizar la configuración de conexión sin regenerar o redistribuir nuevas claves.

En Outline Admin, las DAK van más allá de la implementación oficial de Outline, agregando funciones de gestión automatizada y agrupación de servidores.

#### DAK autogestionadas

Una DAK autogestionada administra automáticamente sus claves de acceso asociadas.
Cuando un cliente solicita acceso y no existe ninguna clave, el sistema creará una bajo demanda.
Si una clave expira o alcanza su límite de datos, las claves de acceso subyacentes se eliminarán automáticamente.
Ejemplo de un nombre de clave de acceso generado automáticamente: `self-managed-dak-access-key-{dak_id}`.
Estas claves de acceso están ocultas en Outline Admin, pero permanecen visibles en Outline Manager.

Las DAK autogestionadas utilizan un pool de servidores para decidir dónde crear nuevas claves de acceso.
Puede elegir cómo se forma este pool utilizando uno de los siguientes modos:

Las DAK autogestionadas utilizan un pool de servidores para decidir dónde crear nuevas claves de acceso.
Puede elegir cómo se forma este pool utilizando uno de los siguientes modos:

#### Selección manual de servidores

En este modo, se listan los servidores disponibles y puede seleccionar manualmente uno o más servidores para incluirlos en el pool.
Cuando la DAK cree una clave de acceso automáticamente, seleccionará uno de estos servidores.

#### Selección de servidores basada en etiquetas

En lugar de seleccionar servidores manualmente, puede asignar etiquetas a los servidores (por ejemplo, `EU`, `US`, `High-Speed`,
o `Irancell`).
Al crear una DAK autogestionada, puede elegir qué etiquetas incluir.
La DAK utilizará automáticamente todos los servidores que coincidan con esas etiquetas para formar su pool.

#### DAK manuales

Una DAK manual no crea ni elimina claves de acceso automáticamente.
En su lugar, el administrador conecta/desconecta las claves de acceso manualmente, similar a las claves de acceso dinámicas oficiales de Outline.

### Verificación de estado

Outline Admin incluye un sistema automatizado de verificación de estado (Health Check) para supervisar el estado y la disponibilidad de sus servidores.

Al agregar un nuevo servidor a Outline Admin, se crea automáticamente una verificación de estado para ese servidor.
Puede configurar el intervalo de verificación (con qué frecuencia se prueba el servidor) y el tiempo de espera de las notificaciones (cuánto tiempo esperar antes de enviar otra alerta) en la sección de verificaciones de estado.

### Canales de notificación

Para garantizar que se le informe rápidamente sobre problemas del servidor, Outline Admin le permite definir y administrar canales de notificación.

Por ejemplo, puede configurar un canal de notificación de Telegram y vincularlo a la verificación de estado de su servidor.
Si el servidor se vuelve inaccesible o falla su verificación, Outline Admin enviará automáticamente una notificación a través del canal elegido.

### Fecha de expiración

Outline Admin le permite establecer una fecha de expiración tanto para las claves de acceso estándar como para las dinámicas.
Cuando una clave de acceso alcanza su fecha de expiración, se deshabilitará automáticamente, evitando cualquier conexión posterior.

### Etiquetas

Las etiquetas ofrecen una forma simple y flexible de organizar y agrupar servidores en Outline Admin.
Puede asignar una o más etiquetas a cada servidor, por ejemplo, `EU`, `US`, `Asia`, `High-Speed` o `Irancell`.

### Prefijo

**Los prefijos** le permiten disfrazar las conexiones de Shadowsocks para que parezcan similares a otros protocolos de red permitidos.
Esto ayuda a eludir los firewall que bloquean o inspeccionan el tráfico cifrado, haciendo que las conexiones de Outline parezcan protocolos conocidos como `HTTP`, `TLS`, `DNS` o `SSH`.

Un prefijo es una corta secuencia de bytes que se agrega al inicio de una conexión de Shadowsocks.
El número de puerto utilizado debería coincidir generalmente con el protocolo que el prefijo está imitando, por ejemplo, el puerto `80` para
`HTTP` o
`443` para `HTTPS`.

En Outline Admin, los prefijos se pueden configurar tanto para claves de acceso estáticas como dinámicas.
Los administradores pueden definir y asignar prefijos para ayudar a los usuarios a conectarse de manera más confiable en redes restringidas.

Casos de uso de ejemplo:

Simular solicitudes `HTTP` (`"POST "` → puerto `80`)

Simular tráfico `TLS` (`"\u0016\u0003\u0001\u0000\u00a8\u0001\u0001"` → puerto `443`)

Simular handshakes de `SSH` (`"SSH-2.0\r\n"` → puerto `22`)

> [!NOTE]
> Los prefijos no deben superar los 16 bytes. Los prefijos más largos pueden causar colisiones de sal (salt), lo cual podría reducir la seguridad del cifrado.

---

## Instalación

### Docker

Antes de instalar Outline Admin, asegúrese de que Docker y Docker Compose estén instalados en su máquina. Utilice los siguientes
comandos para iniciar el contenedor:

```bash
docker run -d -p 3000:3000 --name outline-admin -v ./oa_data:/app/data -v ./logs:/app/logs --restart unless-stopped amro045/outline-admin:latest
```

#### Docker Compose

Para simplificar la instalación, puede utilizar un archivo Docker Compose:

```bash
wget -O docker-compose.yml https://raw.githubusercontent.com/AmRo045/OutlineAdmin/main/docker-compose.yml
```

```bash
docker compose up -d
```

o

```bash
docker-compose up -d
```

### NodeJS

Para ejecutar este proyecto en su máquina, asegúrese de tener instalado Node.js v20 o posterior y npm v10 o posterior.
Siga los pasos a continuación para configurar Outline Admin utilizando Node.js:

#### Paso 1: Preparar los archivos del proyecto

```bash
git clone https://github.com/AmRo045/OutlineAdmin.git
cd OutlineAdmin
cp .env.example .env
```

#### Paso 2: Instalar dependencias

```bash
npm install
```

#### Paso 3: Crear la base de datos

```bash
npx prisma migrate deploy 
npx prisma generate
```

#### Paso 4: Compilar el proyecto

```bash
npm run compile
npm run setup 
npm run build
```

#### Paso 5: Iniciar la aplicación

```bash
cd .next/standalone
node server.js
```

---

## Integración con Nginx

Si desea exponer Outline Admin a través de `HTTPS` utilizando su propio dominio, el enfoque recomendado es ejecutarlo detrás de
Nginx
como un proxy inverso.

A continuación se muestra una configuración de ejemplo de Nginx que puede usar como punto de partida:

```conf
server {
    listen 443 ssl;
    server_name your-outline-admin-domain.com;

    ssl_certificate /etc/letsencrypt/live/your-outline-admin-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-outline-admin-domain.com/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;

    location / {
        proxy_pass http://localhost:3000;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

server {
    listen 80;
    server_name your-outline-admin-domain.com;

    return 301 https://$host$request_uri;
}
```

---

## Actualización a la última versión

Obtenga la última versión de la imagen outline-admin

```bash
docker pull amro045/outline-admin:latest
```

Detenga el contenedor en ejecución

```bash
docker compose down
```

Reinicie el contenedor

```bash
docker compose up -d
```

Limpie la imagen antigua para liberar espacio en disco

```bash
docker rmi {old-image-id}
```

Reemplace {old-image-id} con el ID de la imagen antigua que desea eliminar.

---

## Desarrollo

Siga los pasos a continuación:

#### Paso 1: Preparar los archivos del proyecto

```bash
git clone https://github.com/AmRo045/OutlineAdmin.git
cd OutlineAdmin
cp .env.example .env
```

#### Paso 2: Instalar dependencias

```bash
npm install
```

#### Paso 3: Crear la base de datos

```bash
npx prisma db push
npx prisma generate
```

#### Paso 4: Compilar el proyecto

```bash
npm run compile
npm run setup
```

#### Paso 5: Iniciar la aplicación

```bash
npm run dev
```

---

## Contraseña de administrador

Para actualizar la contraseña del usuario administrador, utilice uno de los siguientes comandos.

Para contenedores Docker:

```bash
docker exec -it outline-admin npm run password:change "your new password"
```

Para instalación sin Docker:

```bash
npm run password:change "your new password"
```

---

## Donación

Si considera útil este proyecto y desea apoyar su desarrollo, considere realizar una donación. ¡Su apoyo es muy apreciado!

### BTC

```
bc1qjmnnw4779ntv08uuqmpqnx7hqmygl08z4z500a
```

### USDT

```
0xCcF2117F837b16fbc0FbDe0178De0a2aCbfadC58
```

### TON

```
UQByW0gL9r89D4oFagC3ZRCEctIoh6XjHu7zv5xU2wcPVATT
```

### ETH

```
0xCcF2117F837b16fbc0FbDe0178De0a2aCbfadC58
```

---

## Capturas de pantalla

![Login](/.github/screenshots/1-login.png)
![Servers](/.github/screenshots/2-servers.png)
![New server](/.github/screenshots/3-new-server.png)
![Server settings](/.github/screenshots/4-server-settings.png)
![Server metrics](/.github/screenshots/5-server-metrics.png)
![Server access keys](/.github/screenshots/6-server-access-keys.png)
![Dynamic access keys](/.github/screenshots/7-dynamic-access-keys.png)
![New dynamic access key](/.github/screenshots/8-new-dynamic-access-key.png)
![Health checks](/.github/screenshots/9-health-checks.png)
![Notification channels](/.github/screenshots/10-notification-channels.png)
![New notification channels](/.github/screenshots/11-new-notification-channel.png)
![Tags](/.github/screenshots/12-tags.png)
