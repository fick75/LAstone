[README.md](https://github.com/user-attachments/files/25299137/README.md)
# 🌐 SISTEMA WEB CITRO
## Gestión Académica Digital - Aplicación Web Completa

<div align="center">

**Sistema profesional para gestión de formularios académicos**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Google Apps Script](https://img.shields.io/badge/Google%20Apps%20Script-4285F4?style=for-the-badge&logo=google&logoColor=white)

</div>

---

## ✨ Características

### 🎨 Frontend Moderno
- **Diseño profesional** inspirado en gestión institucional
- **100% responsive** - funciona en móvil, tablet y escritorio
- **4 formularios dinámicos** con validación en tiempo real
- **Generación de PDFs** del lado del cliente (jsPDF)
- **UX optimizada** con animaciones suaves y feedback visual

### ☁️ Backend Serverless
- **Google Apps Script** - sin necesidad de servidor propio
- **Almacenamiento en Google Drive** - carpetas organizadas automáticamente
- **Registro en Google Sheets** - base de datos integrada
- **Emails automáticos** - confirmación al usuario y notificación al admin
- **100% gratis** - sin costos de hosting

### 📋 Formularios Incluidos

1. **Apoyo a Actividades Académicas** (Verde)
   - Viáticos, congresos, estancias, trabajo de campo
   - Folio: `AAC-AAAAMMDD-HHMMSS`

2. **Aval Institucional** (Azul)
   - Representación del CITRO en eventos
   - Folio: `AVI-AAAAMMDD-HHMMSS`

3. **Apoyo a Terceros** (Morado)
   - Invitar ponentes/colaboradores externos
   - Folio: `TER-AAAAMMDD-HHMMSS`

4. **Comité Tutorial** (Teal)
   - Conformación/modificación de comités de tesis
   - Folio: `CMT-AAAAMMDD-HHMMSS`

---

## 🚀 Instalación Rápida

### Pre-requisitos
- Cuenta de Google (Gmail)
- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Editor de texto (Notepad++, VS Code, Sublime, etc.)

### Paso 1: Backend (5 minutos)
```
1. Ir a: https://script.google.com
2. Nuevo proyecto → Pegar código de backend/backend.gs
3. Editar email del admin (línea 18)
4. Ejecutar: setupGoogleDrive()
5. Deploy → New deployment (Web app, Anyone)
6. Copiar URL
```

### Paso 2: Frontend (2 minutos)
```
1. Abrir: frontend/config.js
2. Pegar URL del backend (línea 15)
3. Editar email admin (línea 21)
4. Guardar
```

### Paso 3: Hosting (10 minutos)
```
OPCIÓN A - GitHub Pages (Gratis):
1. github.com → New repository
2. Upload files (todos de frontend/)
3. Settings → Pages → Deploy
4. URL: https://usuario.github.io/repo

OPCIÓN B - Netlify (Gratis):
1. netlify.com → New site
2. Drag & drop carpeta frontend/
3. URL: https://nombre.netlify.app
```

### Paso 4: Prueba
```
1. Abrir tu sitio
2. Llenar formulario de prueba
3. Enviar
4. Verificar email de confirmación
5. Ver PDF en Google Drive
```

**✅ ¡Listo en 20 minutos!**

---

## 📁 Estructura del Proyecto

```
CITRO_Web_App/
│
├── frontend/                   # Aplicación web (cliente)
│   ├── index.html             # Página principal
│   ├── styles.css             # Estilos profesionales
│   ├── app.js                 # Lógica de aplicación
│   ├── forms-data.js          # Configuración de formularios
│   └── config.js              # ⚙️ Configuración (EDITAR AQUÍ)
│
├── backend/
│   └── backend.gs             # Google Apps Script (servidor)
│
├── GUIA_INSTALACION.md        # 📘 Guía paso a paso completa
└── README.md                  # Este archivo
```

---

## 🎯 Flujo de Funcionamiento

```
┌──────────────┐
│   USUARIO    │
│  (Navegador) │
└──────┬───────┘
       │ 1. Llena formulario
       ↓
┌──────────────┐
│   FRONTEND   │
│  HTML/CSS/JS │
├──────────────┤
│ • Valida     │
│ • Genera PDF │
│ • Envía POST │
└──────┬───────┘
       │ 2. HTTP POST (JSON + PDF base64)
       ↓
┌──────────────────────┐
│  BACKEND             │
│  Google Apps Script  │
├──────────────────────┤
│ • Recibe datos       │
│ • Guarda PDF         │ → Google Drive
│ • Registra          │ → Google Sheets
│ • Envía emails      │ → Gmail
└──────┬───────────────┘
       │ 3. Respuesta (success + folio)
       ↓
┌──────────────┐
│   USUARIO    │
│  Recibe:     │
├──────────────┤
│ ✓ Pantalla   │
│   de éxito   │
│ ✓ Email con  │
│   PDF        │
│ ✓ Folio      │
└──────────────┘
```

---

## 🛠️ Tecnologías Utilizadas

### Frontend
- **HTML5** - Estructura semántica
- **CSS3** - Diseño moderno con variables CSS y Grid/Flexbox
- **JavaScript (Vanilla)** - Sin frameworks, puro JS
- **jsPDF** - Generación de PDFs del lado del cliente
- **Google Fonts** - Tipografía Inter

### Backend
- **Google Apps Script** - JavaScript en el servidor de Google
- **Google Drive API** - Almacenamiento de archivos
- **Google Sheets API** - Base de datos
- **Gmail API** - Envío de emails

### Hosting
- **GitHub Pages** / **Netlify** (recomendados)
- O cualquier hosting estático (cPanel, etc.)

---

## 📊 Capacidades

| Característica | Soporte |
|----------------|---------|
| Formularios dinámicos | ✅ 4 tipos |
| Validación en tiempo real | ✅ Sí |
| Generación de PDFs | ✅ Automática |
| Folios únicos | ✅ Con timestamp |
| Almacenamiento cloud | ✅ Google Drive |
| Base de datos | ✅ Google Sheets |
| Emails automáticos | ✅ Confirmación + Admin |
| Responsive design | ✅ Móvil + Desktop |
| Offline mode | ❌ Requiere internet |
| Multi-idioma | ⚠️ Solo español |
| Autenticación de usuarios | ❌ No (open access) |
| Panel de administración | ⚠️ Via Google Sheets |

---

## ⚙️ Configuración

### Archivo: `frontend/config.js`

```javascript
const CONFIG = {
    // URL del backend (Google Apps Script)
    backend_url: 'https://script.google.com/macros/s/[ID]/exec',
    
    // Email del administrador
    admin_email: 'admin@example.com',
    
    // Información institucional
    institucion: 'CITRO',
    universidad: 'Universidad Veracruzana',
    sitio_web: 'https://citrouv.com',
    
    // Configuración de emails
    email_config: {
        enviar_confirmacion: true,
        enviar_notificacion_admin: true
    },
    
    // Otras opciones...
};
```

### Archivo: `frontend/forms-data.js`

Define los campos de cada formulario:

```javascript
const FORMS_CONFIG = {
    apoyo_academico: {
        title: 'Solicitud de Apoyo...',
        fields: [
            {
                name: 'nombre_completo',
                label: 'Nombre completo',
                type: 'text',
                required: true
            },
            // ... más campos
        ]
    },
    // ... más formularios
};
```

---

## 🎨 Personalización

### Cambiar Colores

Editar `frontend/styles.css`:

```css
:root {
    --color-primary: #1B5E20;      /* Verde CITRO */
    --color-secondary: #1A237E;    /* Azul */
    --color-purple: #4A148C;       /* Morado */
    --color-teal: #004D40;         /* Teal */
}
```

### Agregar Nuevo Formulario

1. Agregar configuración en `forms-data.js`
2. Agregar tarjeta en `index.html`
3. Agregar carpeta en backend (Google Drive)
4. Listo - el sistema es modular

### Cambiar Textos

Todos los textos están en:
- `index.html` - Estructura
- `config.js` - Configuración general
- `forms-data.js` - Labels de formularios

---

## 📧 Sistema de Emails

### Email de Confirmación (Usuario)
- **Destinatario:** Email del formulario
- **Asunto:** CITRO - Solicitud Recibida (Folio: XXX)
- **Contenido:**
  - Confirmación de recepción
  - Detalles del folio
  - Link al PDF en Drive
  - Información de seguimiento

### Email de Notificación (Admin)
- **Destinatario:** Email del admin
- **Asunto:** CITRO - Nueva Solicitud: XXX
- **Contenido:**
  - Resumen de la solicitud
  - Datos del solicitante
  - Link al PDF
  - Datos completos en JSON

---

## 📁 Almacenamiento

### Google Drive
```
CITRO_Solicitudes/
├── 01_Apoyo_Academico/
│   ├── AAC-20260212-103045.pdf
│   └── AAC-20260212-103156.pdf
├── 02_Aval_Institucional/
├── 03_Apoyo_Terceros/
├── 04_Comite_Tutorial/
└── 05_Respaldos/
```

### Google Sheets
```
CITRO_Registro_Solicitudes
┌─────────────┬────────┬───────────┬─────────┬────────────┐
│ Timestamp   │ Folio  │ Tipo      │ Nombre  │ Email      │
├─────────────┼────────┼───────────┼─────────┼────────────┤
│ 2026-02-12  │ AAC-.. │ Apoyo...  │ Ana G.  │ ana@uv.mx  │
└─────────────┴────────┴───────────┴─────────┴────────────┘
```

---

## 🔒 Seguridad

### Frontend
- Validación de campos en cliente
- Sanitización de inputs
- Sin almacenamiento de datos sensibles en localStorage

### Backend
- Apps Script ejecutado bajo tu cuenta Google
- Permisos controlados por Google
- Rate limiting automático de Google

### Recomendaciones
- ⚠️ Sistema actual es "open access" (cualquiera puede enviar)
- Para restringir: agregar autenticación (Google Sign-In)
- Para producción: considerar captcha (hCaptcha, reCAPTCHA)

---

## 📈 Escalabilidad

### Límites de Google Apps Script
- **Ejecuciones diarias:** 20,000 (gratis)
- **Tiempo de ejecución:** 6 minutos por ejecución
- **Tamaño de archivos:** 50 MB por archivo
- **Emails diarios:** 100 (cuenta gratis), 1,500 (Google Workspace)

### Para alto volumen
- Upgrade a Google Workspace
- O migrar backend a Firebase/Node.js

---

## 🐛 Troubleshooting

Ver **GUIA_INSTALACION.md** sección "Troubleshooting" para:
- Error "Failed to fetch"
- No recibo emails
- PDF no se genera
- Problemas de permisos

---

## 📝 Licencia

Uso exclusivo del Centro de Investigaciones Tropicales (CITRO) de la Universidad Veracruzana.

---

## 🤝 Contribuir

Para mejoras o personalizaciones:
1. Clonar el proyecto
2. Hacer cambios en tu copia
3. Probar exhaustivamente
4. Documentar cambios

---

## 📞 Soporte

- **Documentación:** `GUIA_INSTALACION.md`
- **Código comentado:** Todos los archivos
- **Logs:** F12 en navegador + Google Apps Script Executions

---

## ✅ Checklist de Producción

Antes de lanzar oficialmente:

- [ ] Backend deployado y probado
- [ ] Emails configurados correctamente
- [ ] Hosting configurado (GitHub Pages/Netlify)
- [ ] Dominio personalizado (opcional)
- [ ] Prueba completa de cada formulario
- [ ] Emails llegando correctamente
- [ ] PDFs generándose correctamente
- [ ] Google Sheets registrando datos
- [ ] Textos personalizados
- [ ] Colores institucionales aplicados
- [ ] Mobile testing completado
- [ ] Usuarios capacitados
- [ ] Contacto de soporte definido

---

<div align="center">

**🎓 Centro de Investigaciones Tropicales (CITRO)**  
**Universidad Veracruzana**

[citrouv.com](https://citrouv.com) • [citro@uv.mx](mailto:citro@uv.mx)

---

**Desarrollado con ❤️ para la comunidad académica del CITRO**

*Versión Web 1.0 - Febrero 2026*

</div>
