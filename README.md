# Dsy ONLINE STORE

Sitio web oficial de presentación y catálogo de **Dsy ONLINE STORE**, una tienda enfocada en detalles personalizados, mugs y termos.

El proyecto está diseñado con HTML, CSS y JavaScript puros, por lo que no requiere instalación de paquetes ni procesos de compilación.

## Vista desplegada

El sitio está desplegado mediante **GitHub Pages** y disponible en:

**[https://dsyregalos.com](https://dsyregalos.com)**

También puede consultarse desde la URL generada por GitHub Pages:

**[https://sayerpro.github.io/Dsy-Store](https://sayerpro.github.io/Dsy-Store)**

## Características

- Página principal con presentación de la marca, servicios, información y contacto.
- Catálogo de mugs personalizados organizado por colecciones:
  - Selección Colombia.
  - Mug mágico personalizado.
  - Mascotas.
  - Diseños personalizados.
  - Edición navideña.
  - Grinch navideño.
- Catálogo de termos personalizados organizado por categorías:
  - Mascotas.
  - Deportes.
  - Colegio.
  - Bicolor personalizado.
- Visor ampliado (_lightbox_) para las imágenes de los productos.
- Navegación adaptable para escritorio, tabletas y dispositivos móviles.
- Consulta directa por WhatsApp con mensajes prellenados.
- Formulario de consulta que genera un mensaje personalizado para WhatsApp.
- Carga opcional de una imagen JPG, PNG o WebP desde PC o celular.
- Botón para copiar el correo electrónico y enlace directo a Instagram.
- Iconos de Lucide, tipografías de Google Fonts y diseño en tonos negros, dorados y rosas.

## Páginas del proyecto

| Archivo                      | Contenido                                                                        |
| ---------------------------- | -------------------------------------------------------------------------------- |
| [`index.html`](index.html)   | Página principal, presentación de la tienda y canales de contacto.               |
| [`mugs.html`](mugs.html)     | Catálogo completo de mugs personalizados.                                        |
| [`termos.html`](termos.html) | Catálogo completo de termos personalizados.                                      |
| [`styles.css`](styles.css)   | Estilos generales, componentes, diseño responsive y lightbox.                    |
| [`app.js`](app.js)           | Datos de los catálogos, renderizado, menú móvil, formulario y visor de imágenes. |
| [`CNAME`](CNAME)             | Dominio personalizado utilizado por GitHub Pages.                                |

## Estructura

```text
Dsy-Store/
├── index.html
├── mugs.html
├── termos.html
├── styles.css
├── app.js
├── CNAME
├── README.md
└── images/
    ├── logos/
    ├── mugs/
    │   ├── edicion-navidad/
    │   ├── grinch-navideno/
    │   ├── magico-personalizado/
    │   ├── mascotas/
    │   ├── personalizados/
    │   └── seleccion-colombia/
    ├── termos/
    │   ├── bicolor-personalizado/
    │   ├── colegio/
    │   ├── deportes/
    │   └── mascotas/
    └── caja-sorpresa.jpg
```

## Datos de contacto y catálogos

La configuración principal se encuentra al inicio de [`app.js`](app.js):

- `WHATSAPP_NUMBER`: Número internacional utilizado en los enlaces de WhatsApp.
- `CONTACT_EMAIL`: Correo electrónico mostrado y copiado desde el sitio.
- `TAZAS_PERSONALIZADAS`: Colección y datos de los mugs.
- `TERMOS_PERSONALIZADOS`: Colección y datos de los termos.

Las imágenes de cada producto deben conservarse dentro de las rutas utilizadas por estos arreglos.

## Ejecutar localmente

No se requiere un gestor de paquetes. Puedes abrir `index.html` directamente en el navegador o iniciar un servidor local, por ejemplo:

```powershell
python -m http.server 8000
```

Luego visita:

```text
http://localhost:8000
```

## Publicación en GitHub Pages

El despliegue utiliza el dominio personalizado definido en el archivo `CNAME`.

Para publicar cambios:

1. Confirma los cambios en la rama principal.
2. Envía la rama a GitHub.
3. En el repositorio, abre **Settings → Pages**.
4. Configura la fuente en **Deploy from a branch**.
5. Selecciona la rama principal y la carpeta `/ (root)`.
6. Mantén el archivo `CNAME` en la raíz para conservar el dominio personalizado.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Google Fonts
- Lucide Icons
- GitHub Pages

## Referencias

- **Autor:** [TheSrSmith] ♥
- **Última fecha de actualización:** 16 de diciembre de 2026
