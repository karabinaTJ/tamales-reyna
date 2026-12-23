# Tamales Reyna – Estilo Sinaloa

Primera base de interfaz PWA para desplegar en Vercel.

## Contenido
- Menú inicial con los 19 productos y precios proporcionados.
- Filtros por categoría, carrito y resumen de pedido de demostración.
- Diseño adaptable a celular.
- Manifest y service worker básicos para instalación como PWA y caché offline.

## Importante: estado de esta versión
Esta es una **primera vista desplegable**, no todavía el sistema de producción. El carrito y el resumen funcionan en el navegador, pero el formulario no envía pedidos al negocio. No incluye base de datos, autenticación de dos administradores, gestión real de inventario/promociones ni notificaciones push. Esas funciones requieren conectar un backend y configurarlo antes de aceptar pedidos reales.

## Publicar en Vercel
1. Sube todos los archivos de esta carpeta al repositorio GitHub `tamales-reyna` (en la raíz).
2. En Vercel, selecciona **Add New → Project** y elige el repositorio.
3. Framework Preset: **Other**. Build Command y Output Directory pueden quedar vacíos para este sitio estático.
4. Presiona **Deploy**.

Vercel generará una URL pública `*.vercel.app` cuando el despliegue termine.
