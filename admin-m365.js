# 🔷 GUÍA DE INSTALACIÓN — CITRO en Microsoft 365
## Paso a Paso Completo (45 minutos)

---

## 🗺️ MAPA DE LA ARQUITECTURA

```
 USUARIO
    │  Login con cuenta institucional @uv.mx
    ▼
┌─────────────────────────────────────────────────────────┐
│   FRONTEND (HTML/JS)                                    │
│   SharePoint Pages / Azure Static Web Apps             │
│   ─────────────────────────────────────────────────    │
│   • MSAL  → Azure Active Directory                      │
│   • Fetch → Microsoft Graph API                         │
│   • jsPDF → Generación local de PDF                     │
└────────────────┬────────────────────────────────────────┘
                 │ Microsoft Graph API (token AAD)
        ┌────────┼──────────────────────────┐
        ▼        ▼                          ▼
  SharePoint  Outlook / Exchange    Power Automate
  ─────────── ──────────────────    ──────────────
  • Lista     • Email confirmación  • Teams notif.
    solicitudes • Email admin       • Calendar CT
  • Biblioteca• Calendario Outlook
    PDFs
```

---

## 📦 TECNOLOGÍAS USADAS

| Función | Antes (Google) | Ahora (M365) |
|---------|---------------|--------------|
| Autenticación | Google OAuth | **Azure Active Directory (MSAL)** |
| Base de datos | Google Sheets | **SharePoint List** |
| Almacenamiento | Google Drive | **SharePoint Library** |
| Emails | Gmail (Apps Script) | **Outlook / Microsoft Graph** |
| Calendario | Google Calendar | **Outlook Calendar** |
| Backend | Google Apps Script | **Microsoft Graph API** (sin servidor) |
| Notificaciones | Ninguna | **Microsoft Teams** (Power Automate) |

---

## ⏱️ TIEMPO ESTIMADO

| Paso | Descripción | Tiempo |
|------|-------------|--------|
| 1 | Registrar App en Azure AD | 10 min |
| 2 | Crear sitio SharePoint | 5 min |
| 3 | Configurar SharePoint (script PowerShell) | 5 min |
| 4 | Editar config-m365.js | 3 min |
| 5 | Subir frontend | 5 min |
| 6 | Configurar Power Automate (opcional) | 10 min |
| 7 | Pruebas | 7 min |
| **Total** | | **~45 min** |

---

# PASO 1 — REGISTRAR APP EN AZURE AD (10 min)

## 1.1 Abrir Azure Portal

```
🌐 Ir a: https://portal.azure.com
```

Inicia sesión con tu cuenta de administrador de M365.

## 1.2 Ir a Azure Active Directory

```
Menú lateral → Azure Active Directory
   ó buscar: "Azure Active Directory" en la barra superior
```

## 1.3 Registrar nueva aplicación

```
App registrations → + New registration
```

Llenar:
```
Name:       CITRO - Sistema de Gestión
Account types: Accounts in this organizational directory only
                (Single tenant)
Redirect URI:
  Platform: Single-page application (SPA)
  URL: https://TU_TENANT.sharepoint.com/sites/CITRO-Formularios/SitePages/CITRO.aspx
       (o la URL donde subas el sistema)

→ Register
```

## 1.4 Copiar IDs (¡GUARDAR ESTOS VALORES!)

```
En la página Overview del app registrado:

Application (client) ID:  XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX
                          └─ Copiar como "clientId" en config-m365.js

Directory (tenant) ID:    XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX
                          └─ Copiar como "tenantId" en config-m365.js
```

## 1.5 Configurar permisos API

```
API permissions → Add a permission → Microsoft Graph → Delegated

Agregar los siguientes permisos:
✅ User.Read                  (perfil del usuario)
✅ Sites.ReadWrite.All        (SharePoint: leer y escribir)
✅ Calendars.ReadWrite        (Outlook Calendar)
✅ Mail.Send                  (enviar emails como el usuario)
```

Luego:
```
Grant admin consent for [Tu Organización]
→ Click en "Grant admin consent"
→ Confirmar "Yes"
```

## 1.6 Agregar URLs de Redirect adicionales

```
Authentication → Add a platform → Single-page application

Agregar la URL exacta donde será accedido el sistema:
- https://TU_TENANT.sharepoint.com/sites/CITRO-Formularios/SitePages/CITRO.aspx
- http://localhost:5500 (para desarrollo local)
```

---

# PASO 2 — CREAR SITIO SHAREPOINT (5 min)

## 2.1 Ir a SharePoint Admin Center

```
🌐 https://TU_TENANT-admin.sharepoint.com
   ó: admin.microsoft.com → SharePoint
```

## 2.2 Crear sitio de equipo

```
Sites → Active sites → + Create

Elegir: Team site
Name: CITRO-Formularios
URL: TU_TENANT.sharepoint.com/sites/CITRO-Formularios
```

Anotar la URL completa del sitio — la necesitarás en el config.

---

# PASO 3 — CONFIGURAR SHAREPOINT (5 min)

## 3.1 Instalar PnP PowerShell

Abre PowerShell 7 como administrador:

```powershell
Install-Module PnP.PowerShell -Scope CurrentUser
```

## 3.2 Editar script

Abre `sharepoint-setup/setup-sharepoint.ps1` y editar:

```powershell
$SiteUrl     = "https://TU_TENANT.sharepoint.com/sites/CITRO-Formularios"
$ListName    = "SolicitudesCITRO"     # ← No cambiar (coincide con config-m365.js)
$LibraryName = "PDFs_Solicitudes"     # ← No cambiar
```

## 3.3 Ejecutar script

```powershell
cd ruta\a\sharepoint-setup
.\setup-sharepoint.ps1
```

Se abrirá ventana de login. Autenticarse con cuenta de admin.

**El script creará automáticamente:**
- ✅ Lista `SolicitudesCITRO` con 13 columnas
- ✅ Biblioteca `PDFs_Solicitudes` con 5 carpetas
- ✅ Vistas: Panel Admin, Pendientes, Aprobadas

## 3.4 Verificar en SharePoint

```
Ir al sitio: https://TU_TENANT.sharepoint.com/sites/CITRO-Formularios

Deberías ver:
├─ SolicitudesCITRO (lista)
└─ PDFs_Solicitudes (biblioteca)
    ├─ 01_Apoyo_Academico/
    ├─ 02_Aval_Institucional/
    ├─ 03_Apoyo_Terceros/
    ├─ 04_Comite_Tutorial/
    └─ 05_Solicitud_Libre/
```

---

# PASO 4 — CONFIGURAR config-m365.js (3 min)

Abre `frontend/config-m365.js` y edita:

```javascript
const CONFIG = {
    azure: {
        clientId: 'PEGAR_CLIENT_ID_DEL_PASO_1',   // ← App ID
        tenantId: 'PEGAR_TENANT_ID_DEL_PASO_1',   // ← Directory ID
        scopes: [
            'User.Read',
            'Sites.ReadWrite.All',
            'Calendars.ReadWrite',
            'Mail.Send'
        ]
    },

    sharepoint: {
        siteUrl: 'https://TU_TENANT.sharepoint.com/sites/CITRO-Formularios',
        tenant: 'TU_TENANT',
        listName: 'SolicitudesCITRO',        // No cambiar
        libraryName: 'PDFs_Solicitudes',     // No cambiar
    },

    admins: [
        'director.citro@uv.mx',    // ← Tu email de admin
        'admin@uv.mx',             // ← Agregar más admins aquí
    ],

    email: {
        adminEmail: 'consejo.tecnico@uv.mx',
        enviarConfirmacion: true,
    },
};
```

---

# PASO 5 — SUBIR FRONTEND A SHAREPOINT (5 min)

## Opción A: SharePoint Pages (Recomendado, sin servidor)

### 5.A.1 Preparar archivo HTML

Combinar todos los archivos en uno solo para que SharePoint lo sirva correctamente:

```
Carpeta frontend/ contiene:
├─ index.html         ← Abrir esto en el navegador
├─ styles.css
├─ config-m365.js     ← YA EDITADO con tus datos
├─ auth-msal.js
├─ sharepoint.js
├─ admin-m365.js
├─ calendar-outlook.js
├─ app-m365.js
└─ forms-data.js
```

### 5.A.2 Subir archivos a SharePoint

```
En tu sitio SharePoint:

Documents (o Site Assets) → Upload → Files
→ Seleccionar TODOS los archivos de frontend/
→ Upload
```

### 5.A.3 Crear página con Web Part de Editor de Script

```
Site Pages → + New → Web Part Page
   Nombre: CITRO

Agregar Web Part: "Embed" o "Script Editor"
   → Pegar: <script>location.href = '/sites/CITRO-Formularios/SiteAssets/index.html'</script>
```

### 5.A.4 URL Final

```
https://TU_TENANT.sharepoint.com/sites/CITRO-Formularios/SiteAssets/index.html
```

---

## Opción B: Azure Static Web Apps (URL personalizada)

Si quieres una URL más limpia (ej: `citro.uv.mx`):

```
1. portal.azure.com → Static Web Apps → Create
2. Name: citro-sistema
3. Plan type: Free
4. Source: GitHub / Upload

5. Conectar tu repositorio GitHub:
   - Subir carpeta frontend/ a GitHub
   - Seleccionar el repositorio

6. Deploy → URL: https://citro-sistema.azurestaticapps.net
```

---

## Opción C: IIS o Servidor Web Interno (si tienen hosting institucional UV)

```
Copiar carpeta frontend/ completa al servidor web:
C:\inetpub\wwwroot\citro\

Acceder: https://tu-servidor.uv.mx/citro/
```

---

# PASO 6 — POWER AUTOMATE (Opcional, 10 min)

Agrega notificaciones a **Microsoft Teams** y **Outlook del Consejo Técnico**.

## 6.1 Crear flujo

```
🌐 make.powerautomate.com → + Create → Instant cloud flow

Nombre: CITRO - Notificaciones
Trigger: "When a HTTP request is received"
```

## 6.2 Agregar acciones

### Acción 1: Publicar en Teams

```
+ Add action → Microsoft Teams → Post message in a chat or channel

Team: CITRO - Consejo Técnico   (crear si no existe)
Channel: Solicitudes

Message:
🔔 **Nueva solicitud: @{triggerBody()?['folio']}**

Tipo: @{triggerBody()?['tipo']}
Solicitante: @{triggerBody()?['solicitante']}
Email: @{triggerBody()?['email']}

[Ver PDF](@{triggerBody()?['pdfUrl']})
```

### Acción 2: Agregar al calendario del CT (opcional)

```
+ Add action → Office 365 Outlook → Create event

Calendar: Consejo Técnico CITRO
Subject: Revisar: @{triggerBody()?['folio']}
Start: [7 días después]
Body: Solicitud pendiente de revisión
```

## 6.3 Copiar URL del trigger

```
Al guardar el flujo → Ver URL del trigger HTTP

Copy URL → Pegarla en config-m365.js:
powerAutomate: {
    flowUrl: 'https://prod-XX.REGION.logic.azure.com:443/...'
}
```

---

# PASO 7 — PRUEBAS (7 min)

## 7.1 Abrir el sistema

```
🌐 Ir a la URL donde subiste el frontend
```

## 7.2 Probar Login

```
1. Click en "Iniciar sesión con Microsoft"
2. Seleccionar cuenta @uv.mx
3. Aceptar permisos (primera vez)
4. Deberías ver:
   ✅ Tus iniciales en el header
   ✅ Tu nombre en el menú
```

## 7.3 Probar Formulario

```
1. Click en "Apoyo Académico"
2. Llenar campos (nombre y email se pre-llenan automáticamente)
3. Click "Enviar Solicitud"
4. Verificar:
   ✅ Pantalla de éxito con folio
   ✅ Item en SharePoint List (SolicitudesCITRO)
   ✅ PDF en SharePoint Library (01_Apoyo_Academico/)
   ✅ Email recibido en Outlook
   ✅ Email de admin recibido
```

## 7.4 Probar Panel de Admin

```
(Si tu email está en CONFIG.admins)

1. Click en tu avatar → Panel de Administración
2. Verificar:
   ✅ Dashboard con estadísticas
   ✅ Tabla con la solicitud de prueba
3. Click en "✏️ Editar"
4. Cambiar estado a "Aprobado", monto a 10000
5. Guardar
6. Verificar:
   ✅ Estado actualizado en SharePoint
   ✅ Total autorizado actualizado
   ✅ Email enviado al solicitante (si marcaste "Sí")
```

## 7.5 Probar Outlook Calendar

```
1. Pantalla de éxito → "Agregar a Outlook"
2. Verificar:
   ✅ Evento creado en Outlook Calendar
   ✅ Fechas correctas
   ✅ Folio en descripción
```

---

# 🔒 SEGURIDAD Y PERMISOS

## Configuración de Permisos en SharePoint

### Para la Lista SolicitudesCITRO:

```
Usuarios del sitio:
├─ Todos los usuarios autenticados → Contribute (pueden crear items)
│   └─ NOTA: Los usuarios solo ven SUS propios items
│      (filtrado en el frontend por EmailUsuarioM365)
│
└─ Administradores (grupo) → Full Control
```

### Configurar en SharePoint:

```
Lista SolicitudesCITRO → Settings → Permissions
→ Stop inheriting permissions
→ Agregar:
   - [Nombre de grupo de seguridad de CITRO] → Contribute
   - [Grupo de admins] → Full Control
```

---

# 🔧 TROUBLESHOOTING

## "AADSTS50011: The reply URL does not match"

```
Causa: URL no registrada en Azure AD
Solución:
1. portal.azure.com → App Registration → Authentication
2. Add URI → Pegar la URL exacta donde está el sistema
3. Save
```

## "403 Forbidden en SharePoint"

```
Causa: Permisos insuficientes
Solución:
1. Verificar que el admin haya dado consentimiento en portal.azure.com
2. API Permissions → Grant admin consent
3. Verificar permisos del sitio SharePoint
```

## "Failed to fetch" al subir PDF

```
Causa: CORS o permisos de biblioteca
Solución:
1. Verificar que la biblioteca PDFs_Solicitudes existe
2. Verificar permisos de la biblioteca
3. Revisar consola del navegador (F12) para error específico
```

## Email no llega

```
Causa: Permiso Mail.Send no otorgado
Solución:
1. portal.azure.com → App Reg → API Permissions
2. Verificar que Mail.Send está aprobado (admin consent)
3. El email sale "De:" el usuario autenticado (no un email central)
   → Para email central, usar Power Automate con conector de Outlook
```

## Login en blanco o loop infinito

```
Causa: Redirect URI incorrecta
Solución:
1. Authentication → Add URI → URL exacta del sistema
2. Limpiar caché del navegador
3. Modo incógnito para probar
```

---

# 📊 CÓMO VER LOS DATOS EN SHAREPOINT

## Ver todas las solicitudes:

```
Sitio SharePoint → SolicitudesCITRO
└─ Vista "Panel Administración": todas las columnas
└─ Vista "Pendientes": solo pendientes
└─ Vista "Aprobadas": aprobadas con montos
```

## Ver PDFs:

```
Sitio SharePoint → PDFs_Solicitudes
└─ 01_Apoyo_Academico/ → PDFs de apoyo académico
└─ 02_Aval_Institucional/ → etc.
```

## Exportar a Excel (desde SharePoint):

```
SolicitudesCITRO → Export to Excel
   (botón en la barra de menú de la lista)
```

---

# ✅ CHECKLIST FINAL

```
AZURE AD:
□ App registrada en portal.azure.com
□ Client ID copiado en config-m365.js
□ Tenant ID copiado en config-m365.js
□ Permisos configurados (User.Read, Sites.ReadWrite.All, Calendars.ReadWrite, Mail.Send)
□ Admin consent otorgado
□ Redirect URIs registradas

SHAREPOINT:
□ Sitio creado: .../sites/CITRO-Formularios
□ Script setup-sharepoint.ps1 ejecutado
□ Lista SolicitudesCITRO con columnas creada
□ Biblioteca PDFs_Solicitudes con carpetas creada
□ Permisos del sitio configurados

FRONTEND:
□ config-m365.js editado con Client ID, Tenant ID, URLs
□ Lista de admins configurada
□ Email admin configurado
□ Archivos subidos a SharePoint / Static Web App

POWER AUTOMATE (opcional):
□ Flujo de notificaciones creado
□ URL del flujo copiada en config-m365.js
□ Equipo de Teams "CITRO - Consejo Técnico" creado
□ Canal "Solicitudes" creado

PRUEBAS:
□ Login con Microsoft funciona
□ Formulario envía correctamente
□ PDF aparece en SharePoint Library
□ Item en SharePoint List creado
□ Email de confirmación recibido en Outlook
□ Email de admin recibido
□ Panel de admin muestra datos
□ Editar solicitud actualiza SharePoint
□ Agregar a Outlook Calendar funciona
□ Solicitud Libre funciona
□ "Mis Solicitudes" muestra solo las del usuario
```

---

# 🎉 RESULTADO FINAL

Una vez completado, el sistema funcionará así:

```
Estudiante o académico:
1. Abre URL del sistema (SharePoint/Azure)
2. Login con su cuenta institucional @uv.mx
3. Envía solicitud → se guarda en SharePoint
4. Recibe confirmación en Outlook
5. Evento en su Outlook Calendar
6. Ve sus solicitudes y estados en "Mis Solicitudes"

Administrador (Consejo Técnico):
1. Login → Panel de Administración
2. Ve TODAS las solicitudes
3. Recibe notificaciones en Teams
4. Edita estados y montos desde el panel web
5. Los cambios se guardan directo en SharePoint
6. El solicitante recibe email de actualización

SharePoint queda como:
├─ SolicitudesCITRO (lista con todos los datos)
└─ PDFs_Solicitudes (biblioteca con todos los PDFs)
    ├─ 01_Apoyo_Academico/
    ├─ 02_Aval_Institucional/
    ├─ 03_Apoyo_Terceros/
    ├─ 04_Comite_Tutorial/
    └─ 05_Solicitud_Libre/
```

---

**Centro de Investigaciones Tropicales (CITRO)**  
Universidad Veracruzana  
*Sistema Web M365 — Versión 1.0 — Febrero 2026*
