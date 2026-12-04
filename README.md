# Portal de Consultas Municipales — Cusco

Aplicación Next.js 14 para el portal público de consultas y la administración privada de registros. Mantiene las cuatro modalidades de consulta existentes: código de registro, DNI, carné de extranjería y número de licencia.

## Funciones

- Portal público responsive con identidad visual inspirada en el Cusco: guinda, dorado, tonos piedra y tipografía editorial.
- Secciones de patrimonio, historia, tradiciones y relatos tradicionales.
- Consulta pública por código, DNI, CE y licencia.
- Resultado con titular, documento, registro, licencia, categoría, fechas y estado.
- Fotografía opcional del titular asociada al registro y mostrada en el resultado público.
- Panel administrativo protegido con inicio de sesión, creación, edición y eliminación de registros.
- Fotografías almacenadas en Vercel Blob y URL guardada en Neon PostgreSQL.
- Límite de intentos de acceso y consultas mediante Upstash Redis.

## Requisitos y variables de entorno

Configura en Vercel (y en `.env.local` para desarrollo):

- `DATABASE_URL`: conexión de Neon PostgreSQL.
- `KV_REST_API_URL` y `KV_REST_API_TOKEN`: Upstash Redis para los límites de solicitudes.
- `ADMIN_USER` y `ADMIN_PASSWORD`: credenciales del administrador.
- `AUTH_SECRET`: secreto largo y aleatorio para firmar sesiones.
- `BLOB_READ_WRITE_TOKEN`: token de Vercel Blob para guardar fotografías.

El archivo `.env.example` contiene únicamente nombres y valores de ejemplo; no contiene credenciales reales. Para desarrollo local, cópialo como `.env.local` y completa los valores sin subir `.env.local` a GitHub.

Consulta `.env.example` para ver los nombres exactos. No publiques valores secretos ni los subas a GitHub.

## Actualización necesaria de la base de datos

Antes de desplegar esta versión, abre la consola SQL de Neon y ejecuta una sola vez: `database/001-add-foto-url.sql`. Esta migración agrega la columna opcional `foto_url`; no elimina ni modifica los registros existentes.

## Instalación y ejecución

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`. Para compilar: `npm run build`.

## Carga de fotografías

Desde el panel privado, selecciona una imagen JPG, PNG o WEBP de hasta 4 MB. La imagen se sube a Vercel Blob cuando guardas el registro. Si no se configura `BLOB_READ_WRITE_TOKEN`, la carga se rechazará con un mensaje; los demás datos y consultas siguen funcionando. La fotografía es opcional.

**Privacidad:** la fotografía y los datos mostrados por la consulta pública deben contar con autorización y base legal para su publicación. Evita subir documentos de identidad completos o imágenes que revelen datos que no deban difundirse.

## Dirección del portal en Vercel

La dirección solicitada es `https://municuscoconsulta-gob-pe.vercel.app`. Esta dirección se configura en el proyecto existente desde Vercel; no se puede fijar ni reservar desde el código. Sigue los pasos de `CONFIGURAR-DOMINIO-VERCEL.txt`. Primero comprueba que el nombre esté disponible y conserva el dominio anterior hasta probar el nuevo. No crees otro proyecto ni cambies las conexiones actuales.

## Despliegue en Vercel

1. Actualiza las variables de entorno indicadas.
2. Ejecuta la migración SQL en Neon.
3. Instala dependencias con `npm install`.
4. Ejecuta `npm run build` y corrige cualquier error de configuración.
5. Publica en la rama `main` para que Vercel realice el despliegue.

## Fuentes de contexto cultural

- UNESCO, Ciudad del Cusco: https://whc.unesco.org/es/list/273/
- Gerencia del Centro Histórico del Cusco: https://centrohistorico.cusco.gob.pe/requisitos/
- Fotografía de portada: Angel Joaquín Olivera Zuniga, “Plaza de armas de Cusco.jpg”, Wikimedia Commons, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:Plaza_de_armas_de_Cusco.jpg

Los textos culturales son informativos. Los requisitos, tarifas y trámites deben verificarse en los canales oficiales antes de publicarse como información vigente.

## Vista previa al compartir

El proyecto incluye `app/opengraph-image.png` y metadatos Open Graph/Twitter en `app/layout.js` para mostrar una tarjeta institucional al compartir el portal en aplicaciones compatibles. La imagen utiliza el recurso `public/escudo-cusco.png` que ya formaba parte del proyecto.

La vista previa solo podrá cargarse desde WhatsApp cuando el despliegue esté publicado y el dominio configurado sea accesible públicamente. Algunas aplicaciones pueden mantener en caché una vista previa anterior durante un tiempo.
