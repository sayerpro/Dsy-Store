# Dsy ONLINE STORE

Deisy, De Sayer

Sitio web estático de presentación, catálogo de **Tazas Personalizadas** y contacto directo para **Dsy ONLINE STORE**. Diseñado con una estética elegante en tonos negro profundo, dorado metálico y detalles en rosa neón, con adaptación _responsive_ para dispositivos móviles, tabletas y escritorio.

---

## Características principales

- **Página principal (`index.html`):** Presentación de la marca, secciones de _Inicio_, _Qué hacemos_, _Nosotros_ y _Contacto_.

- **Apartado de Mugs Personalizados (`mugs.html`):** Cuadrícula organizada en filas y columnas con las opciones de mugs y botones de consulta directa por WhatsApp.

- **Apartado de Termos Personalizados (`termos.html`):** Catálogo independiente con galería ampliable y consulta directa por WhatsApp.

- **Visor de imagen en grande (_Lightbox_):** Al hacer clic sobre la imagen de una taza, se amplía en pantalla con opción de cerrar mediante el botón de cierre, clic fuera de la imagen o la tecla `Esc`.

- **Contacto directo y rápido:**
  - Enlace directo a WhatsApp con mensaje prellenado.

  - Botón para copiar el correo electrónico con notificación flotante (_toast_).

  - Enlace a Instagram.

  - Formulario que arma un mensaje personalizado y abre WhatsApp listo para enviar.

- **Navegación _responsive_:** Menú horizontal en pantallas amplias y menú desplegable en dispositivos móviles.

---

## Estructura de carpetas y archivos

Organiza el proyecto en una carpeta principal con la siguiente estructura:

```text

dsy-store/

├── index.html          # Página principal de presentación y contacto

├── mugs.html          # Página dedicada a Tazas Personalizadas

├── styles.css          # Estilos globales, diseño responsive y visor de imagen

├── app.js              # Lógica de menú, galería de tazas, visor y WhatsApp

├── termos.html         # Página dedicada a Termos Personalizados

├── README.md           # Documentación del repositorio en GitHub

└── images/             # Carpeta de recursos gráficos

    ├── logos/

    ├── mugs/

    ├── termos/

    └── caja-sorpresa.jpg

```

> **Nota:** Si descargas este archivo como `README.md.txt`, renómbralo a `README.md` en la raíz de tu repositorio para que GitHub lo muestre automáticamente en la portada del proyecto.

---

## Configuración antes de publicar

Abre `app.js` y verifica las constantes principales al inicio del archivo:

- `WHATSAPP_NUMBER`: Número de WhatsApp en formato internacional sin signos `+` ni espacios (ejemplo: `"573232653744"`).

- `CONTACT_EMAIL`: Correo electrónico de contacto de la tienda.

- `TAZAS_PERSONALIZADAS`: Arreglo con los modelos de mugs, etiquetas, rutas de `images/mugs/` y descripciones.

- `TERMOS_PERSONALIZADOS`: Arreglo con los modelos de termos, etiquetas, rutas de `images/termos/` y descripciones.

---

## Cómo subir y publicar en GitHub

1. Crea un nuevo repositorio en **GitHub** (por ejemplo, `dsy-store`).

2. Coloca todos los archivos (`index.html`, `mugs.html`, `styles.css`, `app.js`, `README.md` y la carpeta `images/`) dentro de la carpeta local del proyecto.

3. Sube los archivos al repositorio mediante Git o desde la interfaz web de GitHub.

4. Para publicarlo en línea gratis con **GitHub Pages**:
   - Entra a **Settings** → **Pages** en tu repositorio.

   - En **Branch**, selecciona `main` (o `master`) y la carpeta `/ (root)`.

   - Guarda los cambios y espera unos minutos hasta que se genere la URL pública.

---

## Información del proyecto

- **Marca:** Dsy ONLINE STORE

- **Tipo de proyecto:** Sitio web estático (HTML5, CSS3 y JavaScript puro)
