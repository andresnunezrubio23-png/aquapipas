# AquaPipas GDL

Sitio de pipas de agua: recorrido visual, calculadora por zona, pedido guiado que se envía por WhatsApp y prototipo del panel de operación.

Publicado con GitHub Pages: https://andresnunezrubio23-png.github.io/aquapipas/

## Archivos

| Archivo | Qué contiene |
| --- | --- |
| `index.html` | Estructura de la página |
| `js/datos.js` | **Lo que más se cambia:** WhatsApp, precios, zonas, textos, preguntas |
| `js/recorrido.js` | Escenas de la portada |
| `js/secciones.js` | Calculadora, servicios, acuerdos y mapa |
| `js/agente.js` | Pedido guiado y mensaje de WhatsApp |
| `js/panel.js` | Prototipo del panel (Fase 2) |
| `js/sonido.js`, `js/ilustraciones.js` | Sonido e ilustraciones de respaldo |
| `css/sitio.css`, `css/ajustes.css` | Estilos |
| `css/utilidades.css` | Generado con Tailwind 3.4.17, no se edita a mano |

Si agregas clases de Tailwind nuevas, genera otra vez las utilidades:

```
npx tailwindcss@3.4.17 --content "index.html,js/*.js" -o css/utilidades.css --minify
```

## Panel

Se abre agregando `#admin` a la dirección. Es un prototipo: los datos son de ejemplo y se guardan solo en el navegador. El PIN no es seguridad real.
Los pedidos de clientes llegan por WhatsApp, no al panel.
