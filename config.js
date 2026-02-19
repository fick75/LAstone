/**
 * ═══════════════════════════════════════════════════════════════
 * CITRO - Archivo de Configuración
 * 
 * INSTRUCCIONES:
 * 1. Copia el Google Apps Script (backend.gs) a Google Apps Script
 * 2. Despliégalo como Web App
 * 3. Copia la URL que te da y pégala en backend_url
 * 4. Configura tu email en admin_email
 * ═══════════════════════════════════════════════════════════════
 */

const CONFIG = {
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // URL DEL BACKEND AKfycbyZCxcHr6wZGKpAepCYT6ClXnWkRsxc133Ge6uz7BNA5OStk6byQXNfme4JOS0seeQ)
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    
    // 👉 EDITAR AQUÍ - Pegar la URL de tu Google Apps Script
    backend_url: 'https://script.google.com/macros/s/AKfycbyZCxcHr6wZGKpAepCYT6ClXnWkRsxc133Ge6uz7BNA5OStk6byQXNfme4JOS0seeQ/exec',
    
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // EMAIL DEL ADMINISTRADOR
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    
    // 👉 EDITAR AQUÍ - Tu correo electrónico
    admin_email: 'citrouvcitrosolicitudes@gmail.com',
    
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // CONFIGURACIONES OPCIONALES
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    
    // Nombre de la institución
    institucion: 'Centro de Investigaciones Tropicales (CITRO)',
    institucion_corta: 'CITRO',
    universidad: 'Universidad Veracruzana',
    
    // Información de contacto
    sitio_web: 'https://citrouv.com',
    email_contacto: 'citro@uv.mx',
    telefono: '+52 (228) 842-1800',
    
    // Ubicación
    ciudad: 'Xalapa',
    estado: 'Veracruz',
    pais: 'México',
    
    // Configuración de emails automáticos
    email_config: {
        enviar_confirmacion: true,  // Enviar email de confirmación al usuario
        enviar_notificacion_admin: true,  // Enviar notificación al admin
        cc_admin: false,  // Copiar admin en email de usuario
        asunto_prefijo: 'CITRO - '  // Prefijo para asuntos de email
    },
    
    // Validación
    validar_email_uv: false,  // Si true, solo acepta correos @uv.mx
    
    // Plazo mínimo (días de anticipación)
    plazo_minimo_dias: 21,  // Mínimo 3 semanas
    
    // Modo de desarrollo
    debug_mode: false,  // Mostrar logs en consola
    
    // Colores institucionales (para futuras personalizaciones)
    colores: {
        primario: '#1B5E20',
        secundario: '#1A237E',
        terciario: '#4A148C',
        cuaternario: '#004D40'
    }
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// NO EDITAR DEBAJO DE ESTA LÍNEA
// (A menos que sepas lo que estás haciendo)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Validar configuración al cargar
if (CONFIG.debug_mode) {
    console.log('📋 Configuración CITRO cargada:', CONFIG);
}

// Función para validar que la configuración esté completa
function validateConfig() {
    const warnings = [];
    
    if (CONFIG.backend_url.includes('TU_DEPLOYMENT_ID')) {
        warnings.push('⚠️ Backend URL no configurada. Edita config.js con tu URL de Google Apps Script.');
    }
    
    if (CONFIG.admin_email === 'admin@example.com') {
        warnings.push('⚠️ Email del administrador no configurado.');
    }
    
    if (warnings.length > 0) {
        console.warn('Configuración incompleta:');
        warnings.forEach(w => console.warn(w));
    }
    
    return warnings.length === 0;
}

// Auto-validar en desarrollo
if (CONFIG.debug_mode) {
    validateConfig();
}
