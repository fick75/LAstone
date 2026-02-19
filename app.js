/**
 * ═══════════════════════════════════════════════════════════════
 * CITRO - Sistema de Gestión Académica Digital
 * Aplicación Principal (JavaScript)
 * ═══════════════════════════════════════════════════════════════
 */

// Estado de la aplicación
const appState = {
    currentTramite: null,
    currentSection: 'landing',
    formData: {},
    folio: null
};

/**
 * ═══════════════════════════════════════════════════════════════
 * NAVEGACIÓN
 * ═══════════════════════════════════════════════════════════════
 */

function goToHome() {
    showSection('landing');
    resetForm();
}

function goToPanel() {
    // Aquí puedes redirigir a un panel de administración si lo necesitas
    alert('Panel de control próximamente disponible');
}

function backToLanding() {
    showSection('landing');
    resetForm();
}

function showSection(sectionName) {
    // Ocultar todas las secciones
    document.querySelectorAll('.landing-page, .form-section, .success-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Mostrar sección solicitada
    switch(sectionName) {
        case 'landing':
            document.getElementById('landing-page').classList.add('active');
            break;
        case 'form':
            document.getElementById('form-section').classList.add('active');
            break;
        case 'success':
            document.getElementById('success-section').classList.add('active');
            break;
    }
    
    appState.currentSection = sectionName;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * ═══════════════════════════════════════════════════════════════
 * SELECCIÓN DE TRÁMITE
 * ═══════════════════════════════════════════════════════════════
 */

function selectTramite(tramiteType) {
    appState.currentTramite = tramiteType;
    
    // Cargar formulario correspondiente
    loadForm(tramiteType);
    
    // Mostrar sección de formulario
    showSection('form');
}

/**
 * ═══════════════════════════════════════════════════════════════
 * GENERACIÓN DINÁMICA DE FORMULARIOS
 * ═══════════════════════════════════════════════════════════════
 */

function loadForm(tramiteType) {
    const formConfig = FORMS_CONFIG[tramiteType];
    
    if (!formConfig) {
        alert('Tipo de trámite no encontrado');
        return;
    }
    
    // Actualizar títulos
    document.getElementById('form-title').textContent = formConfig.title;
    document.getElementById('form-subtitle').textContent = formConfig.subtitle || 'Complete todos los campos marcados con *';
    
    // Generar campos del formulario
    const formContainer = document.getElementById('dynamic-form');
    formContainer.innerHTML = '';
    
    formConfig.fields.forEach(field => {
        const formGroup = createFormField(field);
        formContainer.appendChild(formGroup);
    });
}

function createFormField(field) {
    const div = document.createElement('div');
    div.className = 'form-group';
    
    // Label
    const label = document.createElement('label');
    label.className = 'form-label' + (field.required ? ' required' : '');
    label.textContent = field.label;
    label.setAttribute('for', field.name);
    div.appendChild(label);
    
    // Input según tipo
    let input;
    
    switch(field.type) {
        case 'text':
        case 'email':
        case 'date':
        case 'number':
            input = document.createElement('input');
            input.type = field.type;
            input.className = 'form-input';
            input.id = field.name;
            input.name = field.name;
            input.placeholder = field.placeholder || '';
            if (field.required) input.required = true;
            break;
            
        case 'select':
            input = document.createElement('select');
            input.className = 'form-select';
            input.id = field.name;
            input.name = field.name;
            if (field.required) input.required = true;
            
            // Opción por defecto
            const defaultOption = document.createElement('option');
            defaultOption.value = '';
            defaultOption.textContent = 'Seleccione...';
            input.appendChild(defaultOption);
            
            // Opciones
            field.options.forEach(option => {
                const opt = document.createElement('option');
                opt.value = option;
                opt.textContent = option;
                input.appendChild(opt);
            });
            break;
            
        case 'textarea':
            input = document.createElement('textarea');
            input.className = 'form-textarea';
            input.id = field.name;
            input.name = field.name;
            input.placeholder = field.placeholder || '';
            input.rows = field.rows || 4;
            if (field.required) input.required = true;
            break;
    }
    
    div.appendChild(input);
    
    // Texto de ayuda
    if (field.help) {
        const help = document.createElement('div');
        help.className = 'form-help-text';
        help.textContent = field.help;
        div.appendChild(help);
    }
    
    return div;
}

/**
 * ═══════════════════════════════════════════════════════════════
 * ENVÍO DE FORMULARIO
 * ═══════════════════════════════════════════════════════════════
 */

async function submitForm() {
    // Validar formulario
    const form = document.getElementById('dynamic-form');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    // Recopilar datos
    const formData = new FormData(form);
    appState.formData = {};
    
    for (let [key, value] of formData.entries()) {
        appState.formData[key] = value;
    }
    
    // Generar folio
    appState.folio = generateFolio(appState.currentTramite);
    
    // Mostrar loading
    showLoading(true);
    
    try {
        // 1. Generar PDF
        const pdfBlob = await generatePDF(appState.currentTramite, appState.formData, appState.folio);
        
        // 2. Enviar a backend (Google Apps Script)
        await sendToBackend({
            tramiteType: appState.currentTramite,
            formData: appState.formData,
            folio: appState.folio,
            pdfBlob: pdfBlob
        });
        
        // 3. Mostrar éxito
        showSuccess();
        
    } catch (error) {
        console.error('Error:', error);
        alert('Ocurrió un error al procesar su solicitud. Por favor, intente nuevamente.');
    } finally {
        showLoading(false);
    }
}

/**
 * ═══════════════════════════════════════════════════════════════
 * GENERACIÓN DE PDF
 * ═══════════════════════════════════════════════════════════════
 */

async function generatePDF(tramiteType, formData, folio) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    const config = FORMS_CONFIG[tramiteType];
    
    // Configuración de colores según tipo
    const colors = {
        apoyo_academico: { primary: [27, 94, 32], light: [232, 245, 233] },
        aval_institucional: { primary: [26, 35, 126], light: [227, 242, 253] },
        apoyo_terceros: { primary: [74, 20, 140], light: [243, 229, 245] },
        comite_tutorial: { primary: [0, 77, 64], light: [224, 242, 241] }
    };
    
    const color = colors[tramiteType] || colors.apoyo_academico;
    
    // Márgenes
    const margin = 20;
    let y = margin;
    
    // ─── Encabezado ───
    doc.setFontSize(12);
    doc.setFont(undefined, 'bold');
    doc.text('CENTRO DE INVESTIGACIONES TROPICALES (CITRO)', 105, y, { align: 'center' });
    
    y += 7;
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text('Universidad Veracruzana', 105, y, { align: 'center' });
    
    y += 10;
    doc.setDrawColor(...color.primary);
    doc.line(margin, y, 210 - margin, y);
    
    // ─── Folio ───
    y += 8;
    doc.setFontSize(9);
    doc.setTextColor(...color.primary);
    doc.setFont(undefined, 'bold');
    doc.text(`Folio: ${folio}`, 105, y, { align: 'center' });
    
    // ─── Título ───
    y += 12;
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.setFont(undefined, 'bold');
    
    const titleLines = doc.splitTextToSize(config.title.toUpperCase(), 170);
    titleLines.forEach(line => {
        doc.text(line, 105, y, { align: 'center' });
        y += 7;
    });
    
    // ─── Fecha ───
    y += 8;
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    const fecha = new Date().toLocaleDateString('es-MX', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
    });
    doc.text(`Xalapa, Ver., ${fecha}`, 190, y, { align: 'right' });
    
    // ─── Destinatario ───
    y += 12;
    doc.text('H. Consejo Técnico', margin, y);
    y += 5;
    doc.text('Centro de Investigaciones Tropicales (CITRO)', margin, y);
    y += 5;
    doc.text('Universidad Veracruzana', margin, y);
    y += 5;
    doc.setFont(undefined, 'bold');
    doc.text('Presente.', margin, y);
    doc.setFont(undefined, 'normal');
    
    // ─── Cuerpo ───
    y += 12;
    const nombre = formData.nombre || formData.nombre_completo || '[Nombre]';
    const matricula = formData.matricula || formData.numero_personal || '[Matrícula]';
    
    const cuerpo = `Por medio del presente, ${nombre}, con número de identificación ${matricula}, ` +
                  `me dirijo respetuosamente a este H. Consejo Técnico para solicitar el apoyo ` +
                  `correspondiente según los datos detallados en el presente documento con folio ${folio}.`;
    
    const cuerpoLines = doc.splitTextToSize(cuerpo, 170);
    cuerpoLines.forEach(line => {
        if (y > 250) {
            doc.addPage();
            y = margin;
        }
        doc.text(line, margin, y);
        y += 6;
    });
    
    // ─── Tabla de datos ───
    y += 10;
    if (y > 200) {
        doc.addPage();
        y = margin;
    }
    
    doc.setFont(undefined, 'bold');
    doc.setFontSize(11);
    doc.text('RESUMEN DE LA SOLICITUD', margin, y);
    
    y += 8;
    doc.setFontSize(9);
    doc.setFont(undefined, 'normal');
    
    // Dibujar tabla
    Object.keys(formData).forEach((key, index) => {
        if (y > 260) {
            doc.addPage();
            y = margin;
        }
        
        const label = key.replace(/_/g, ' ').toUpperCase();
        const value = String(formData[key] || '').substring(0, 100);
        
        // Fondo alternado
        if (index % 2 === 0) {
            doc.setFillColor(...color.light);
            doc.rect(margin, y - 4, 170, 6, 'F');
        }
        
        doc.setFont(undefined, 'bold');
        doc.text(label, margin + 2, y);
        doc.setFont(undefined, 'normal');
        doc.text(value, margin + 60, y);
        
        y += 6;
    });
    
    // ─── Firma ───
    y += 15;
    if (y > 240) {
        doc.addPage();
        y = margin;
    }
    
    doc.text('Atentamente,', margin, y);
    
    y += 20;
    doc.line(margin, y, margin + 60, y);
    y += 5;
    doc.setFont(undefined, 'bold');
    doc.text(nombre, margin, y);
    y += 5;
    doc.setFont(undefined, 'normal');
    doc.setFontSize(8);
    doc.text(String(matricula), margin, y);
    
    // ─── Pie de página ───
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(7);
        doc.setTextColor(128, 128, 128);
        doc.text(
            `Documento generado automáticamente • ${fecha} • Folio: ${folio} • CITRO / Universidad Veracruzana`,
            105,
            287,
            { align: 'center' }
        );
    }
    
    // Retornar blob
    return doc.output('blob');
}

/**
 * ═══════════════════════════════════════════════════════════════
 * ENVÍO A BACKEND
 * ═══════════════════════════════════════════════════════════════
 */

async function sendToBackend(data) {
    // Convertir PDF blob a base64
    const pdfBase64 = await blobToBase64(data.pdfBlob);
    
    const payload = {
        tramiteType: data.tramiteType,
        formData: data.formData,
        folio: data.folio,
        pdfBase64: pdfBase64,
        timestamp: new Date().toISOString()
    };
    
    // Enviar a Google Apps Script
    const response = await fetch(CONFIG.backend_url, {
        method: 'POST',
        mode: 'cors',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
    });
    
    if (!response.ok) {
        throw new Error('Error al enviar datos al servidor');
    }
    
    return await response.json();
}

/**
 * ═══════════════════════════════════════════════════════════════
 * UTILIDADES
 * ═══════════════════════════════════════════════════════════════
 */

function generateFolio(tramiteType) {
    const prefixes = {
        apoyo_academico: 'AAC',
        aval_institucional: 'AVI',
        apoyo_terceros: 'TER',
        comite_tutorial: 'CMT'
    };
    
    const prefix = prefixes[tramiteType] || 'DOC';
    const now = new Date();
    
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hour = String(now.getHours()).padStart(2, '0');
    const minute = String(now.getMinutes()).padStart(2, '0');
    const second = String(now.getSeconds()).padStart(2, '0');
    
    return `${prefix}-${year}${month}${day}-${hour}${minute}${second}`;
}

function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result.split(',')[1]);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
}

function showLoading(show) {
    const overlay = document.getElementById('loading-overlay');
    if (show) {
        overlay.classList.add('active');
    } else {
        overlay.classList.remove('active');
    }
}

function showSuccess() {
    // Actualizar detalles de éxito
    document.getElementById('success-folio').textContent = appState.folio;
    document.getElementById('success-date').textContent = new Date().toLocaleDateString('es-MX');
    document.getElementById('success-type').textContent = FORMS_CONFIG[appState.currentTramite].title;
    
    // Mostrar sección de éxito
    showSection('success');
}

function resetForm() {
    appState.currentTramite = null;
    appState.formData = {};
    appState.folio = null;
    
    const form = document.getElementById('dynamic-form');
    if (form) {
        form.innerHTML = '';
    }
}

/**
 * ═══════════════════════════════════════════════════════════════
 * INICIALIZACIÓN
 * ═══════════════════════════════════════════════════════════════
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 CITRO - Sistema de Gestión Académica Digital');
    console.log('📋 Aplicación iniciada correctamente');
    
    // Mostrar landing page
    showSection('landing');
});
