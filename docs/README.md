# 🪡 Atelier Fiorella — Sitio Web Corporativo

> **Alta Costura Artesanal · Huánuco, Perú**  
> Sitio web profesional de una costurería de alta gama, desarrollado como demostración de capacidades para portafolio.

---

## 📋 Información del Proyecto

| Campo | Detalle |
|-------|---------|
| **Cliente (ficticio)** | Atelier Fiorella — Jr. Dos de Mayo 847, Huánuco |
| **Tipo** | Sitio web corporativo / landing page premium |
| **Versión** | 1.0.0 |
| **Estado** | ✅ Producción lista |
| **Desarrollado por** | TuEmpresa Software Solutions |
| **Fecha** | 2024 |

---

## 🎨 Diseño y Psicología Visual

### Paleta de colores
La paleta fue elegida con base en **psicología del color** aplicada al sector de la moda y la artesanía de lujo:

| Color | Hex | Psicología |
|-------|-----|------------|
| **Dorado** | `#C9A96E` | Exclusividad, lujo, calidad premium |
| **Carbón oscuro** | `#1A1209` | Elegancia, sofisticación, seriedad |
| **Marfil cálido** | `#F8F3EC` | Pureza, delicadeza, artesanía |
| **Marrón dorado** | `#2C1F0E` | Calidez, confianza, tradición |

### Tipografía
- **Display:** `Cormorant Garamond` — serif clásico con serifas elegantes. Evoca la alta costura europea y la artesanía atemporal.
- **Cuerpo:** `Josefin Sans` — geométrica y ligera. Modernidad y legibilidad.

### Elementos de diseño
- Cursor personalizado con seguidor fluido
- Animaciones de scroll reveal escalonadas
- Parallax sutil en hero
- Marquee animado en banda dorada
- Galería masonry con hover overlay
- Loader con aguja de costura animada

---

## 🗂️ Estructura del Proyecto

```
costureria-atelier/
│
├── index.html                  # Página principal (SPA)
│
├── css/
│   └── style.css               # Estilos principales (CSS Variables, BEM)
│
├── js/
│   └── main.js                 # Lógica e interacciones JS
│
├── pages/
│   └── (páginas adicionales futuras)
│
├── assets/
│   ├── images/                 # Imágenes locales (actualmente CDN)
│   ├── fonts/                  # Fuentes locales (actualmente Google Fonts)
│   └── icons/
│       └── favicon.svg         # Favicon vectorial
│
└── docs/
    ├── README.md               # Este archivo
    ├── PROPUESTA_COMERCIAL.md  # Propuesta y precios para el cliente
    └── MANTENIMIENTO.md        # Guía de mantenimiento mensual
```

---

## 🚀 Secciones del Sitio

1. **Hero** — Imagen de impacto con título, subtítulo y estadísticas flotantes
2. **Marquee** — Banda animada con keywords del negocio
3. **Nosotros** — Historia, valores y diferenciadores
4. **Servicios** — 4 servicios en grid oscuro con hover effects
5. **Galería** — Masonry grid con 6 imágenes interactivas
6. **Proceso** — 4 pasos del flujo de trabajo
7. **Testimonios** — Slider automático con 3 reseñas reales
8. **CTA Banner** — Llamada a la acción con fondo parallax
9. **Contacto** — Datos + formulario funcional con validación
10. **Footer** — Completo con navegación, contacto y créditos

---

## ⚙️ Tecnologías Utilizadas

- **HTML5** semántico con metadatos SEO completos
- **CSS3** con custom properties (variables), BEM, Grid, Flexbox
- **JavaScript ES6+** vanilla (sin dependencias)
- **Google Fonts** CDN — Cormorant Garamond + Josefin Sans
- **Unsplash** CDN — imágenes de alta calidad optimizadas
- **IntersectionObserver API** — scroll animations eficientes
- **CSS Animations** — loader, marquee, parallax

### Características técnicas destacadas
- ✅ Totalmente responsive (mobile-first)
- ✅ SEO optimizado (meta tags, OG tags, semántica HTML)
- ✅ Accesibilidad básica (ARIA labels, alt texts, roles)
- ✅ Performance optimizado (imágenes por CDN, CSS sin frameworks pesados)
- ✅ Cursor personalizado (desktop)
- ✅ WhatsApp flotante con mensaje predeterminado
- ✅ Formulario con validación y feedback visual

---

## 🛠️ Instalación y Uso

### Requisitos
- Cualquier servidor web (Apache, Nginx, etc.)
- O simplemente abrir `index.html` en un navegador

### Desarrollo local
```bash
# Opción 1: Python
python -m http.server 8000

# Opción 2: Node.js
npx serve .

# Opción 3: VS Code
# Instalar extensión "Live Server" y click derecho → Open with Live Server
```

### Despliegue a producción
```bash
# Subir todos los archivos al servidor vía FTP/SFTP
# Apuntar el dominio al directorio raíz del proyecto
# Configurar SSL (HTTPS) — obligatorio para formularios
```

---

## 🔧 Personalización Rápida

### Cambiar información de contacto
En `index.html`, buscar y reemplazar:
- `+51 962 000 001` → número real del cliente
- `hola@atelierfiorella.pe` → correo real
- `Jr. Dos de Mayo 847, Huánuco` → dirección real
- `https://wa.me/51962000001` → enlace WhatsApp real

### Cambiar imágenes
Las imágenes usan Unsplash CDN. Para imágenes propias:
1. Subir imágenes a `/assets/images/`
2. Reemplazar las URLs de Unsplash en `index.html`

### Conectar el formulario a un backend
En `js/main.js`, función de submit del formulario (línea ~100):
```javascript
// Reemplazar la simulación por una llamada real:
const response = await fetch('/api/contacto', {
  method: 'POST',
  body: new FormData(contactForm)
});
```
O integrar con **Formspree**, **EmailJS**, o un backend PHP/Node propio.

---

## 💰 Inversión y Propuesta Comercial

Ver archivo `docs/PROPUESTA_COMERCIAL.md` para la propuesta completa con precios sugeridos.

**Resumen referencial (mercado peruano 2024–2025):**
| Servicio | Precio |
|----------|--------|
| Desarrollo del sitio (como este) | S/ 2,500 – S/ 4,500 |
| Dominio `.pe` o `.com` | S/ 80 – S/ 150 / año |
| Hosting profesional | S/ 250 – S/ 480 / año |
| SSL certificado | Incluido en hosting |
| Soporte y mantenimiento mensual | S/ 150 – S/ 350 / mes |

---

## 📞 Soporte

**TuEmpresa Software Solutions**  
📧 contacto@tuempresa.pe  
📱 WhatsApp: +51 XXX XXX XXX  
🌐 www.tuempresa.pe

---

*Desarrollado con 🪡 en Huánuco, Perú*
