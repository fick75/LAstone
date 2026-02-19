/**
 * ═══════════════════════════════════════════════════════════════
 * CITRO — Configuración Microsoft 365
 * ⚙️  EDITAR ESTOS VALORES ANTES DE USAR
 * ═══════════════════════════════════════════════════════════════
 */
const CONFIG = {

    // ── AZURE AD ──────────────────────────────────────────────
    azure: {
        // portal.azure.com → App registrations → tu app → Overview
        clientId: 'PEGAR_CLIENT_ID_AQUI',
        tenantId: 'PEGAR_TENANT_ID_AQUI',
        scopes: [
            'User.Read',
            'Sites.ReadWrite.All',
            'Calendars.ReadWrite',
            'Mail.Send'
        ]
    },

    // ── SHAREPOINT ───────────────────────────────────────────
    sharepoint: {
        // URL de tu sitio SharePoint (sin / al final)
        siteUrl: 'https://TU_TENANT.sharepoint.com/sites/CITRO-Formularios',
        tenant:  'TU_TENANT',          // solo la parte antes de .sharepoint.com
        listName: 'SolicitudesCITRO',  // nombre exacto de la lista
        libraryName: 'PDFs_Solicitudes' // nombre exacto de la biblioteca
    },

    // ── POWER AUTOMATE (Opcional) ────────────────────────────
    powerAutomate: {
        // URL del trigger HTTP del flujo (dejar vacío si no se usa)
        flowUrl: ''
    },

    // ── ADMINISTRADORES ──────────────────────────────────────
    // Emails que tendrán acceso al Panel de Administración
    admins: [
        'admin@uv.mx',          // ← Cambiar por emails reales
        'director.citro@uv.mx'
    ],

    // ── INSTITUCIÓN ──────────────────────────────────────────
    institucion: {
        nombre:      'Centro de Investigaciones Tropicales (CITRO)',
        nombreCorto: 'CITRO',
        universidad: 'Universidad Veracruzana',
        email:       'citro@uv.mx',
        sitio:       'https://citrouv.com',
        ciudad:      'Xalapa, Veracruz, México'
    },

    // ── EMAIL ────────────────────────────────────────────────
    email: {
        adminEmail:           'consejo.tecnico@uv.mx',
        enviarConfirmacion:   true
    },

    // ── OPCIONES ─────────────────────────────────────────────
    options: {
        soloUV:          false,        // true = solo permite @uv.mx
        dominioPermitido: 'uv.mx',
        debug:           false
    }
};
