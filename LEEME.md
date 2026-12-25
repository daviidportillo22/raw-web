# Web de RAW Audiovisual

Panel para editar la web: **tuweb.netlify.app/admin**

## Qué se edita desde el panel
- **Banner principal:** titular, bajada, video de fondo, video para celular, póster e imágenes.
- **Videoclips:** link de YouTube, título, artista, año, rol, imagen, color, créditos y fotogramas. Se ordenan arrastrando. Los **destacados** (hasta 7) se ven a pantalla completa; todos aparecen en la lista y tienen su propia página para compartir.
- **Antes y después del color:** el mismo cuadro sin colorizar y colorizado. La sección aparece cuando cargás el primero.
- **Contenido para redes:** videos verticales de menos de 1 minuto (influencers, marcas, eventos).
- **Influencers:** nombre, link del reel de Instagram y fotograma. Cada colaboración aparece cuando tiene su video.
- **Cortometrajes:** link, título, año, sinopsis, imagen.

Cada vez que tocás **Publicar**, Netlify actualiza la web en uno o dos minutos.
Para sumar un trabajo nuevo, agregalo en **Videoclips**: la web no lo toma sola de la lista de YouTube.
Las fotos no pueden pesar más de 3 MB (ideal: 1920 px de ancho, en JPG o WebP).

## Instalación (una sola vez)

1. **GitHub:** creá una cuenta gratis en github.com y un repositorio nuevo llamado `raw-web`.
   En el repositorio: *Add file → Upload files* y arrastrá **todo lo que hay dentro** de esta carpeta. Tocá *Commit changes*.
2. **Usuario del panel:** ya está configurado en `admin/config.yml` (daviidportillo22/raw-web).
3. **Netlify:** *Add new project → Import an existing project → GitHub* → elegí `raw-web` → *Deploy*. No hace falta completar nada más (lo indica `netlify.toml`).
4. **App de acceso en GitHub:** *Settings → Developer settings → OAuth Apps → New OAuth App*.
   - Application name: `Panel RAW`
   - Homepage URL: la dirección de tu web en Netlify
   - Authorization callback URL: `https://api.netlify.com/auth/done`
   Guardá, copiá el **Client ID** y generá un **Client secret**.
5. **Conectar el acceso en Netlify:** en tu proyecto, *Access control → OAuth → Install provider → GitHub*, pegá el Client ID y el Client secret.
6. Entrá a **tuweb.netlify.app/admin** → *Iniciar sesión con GitHub*. Listo.

## Videos
- Exportá en H.264 (mp4), 1080p. El banner sin audio, de 10 a 20 segundos.
- Videos de redes: verticales, de menos de 1 minuto, livianos (idealmente menos de 30 MB).
- Los videos se guardan en `media/videos/`; las imágenes que subís, en `media/`.
