{
  "_descripcion": "CITRO — Power Automate Flow para notificaciones adicionales",
  "_instrucciones": [
    "1. Ir a make.powerautomate.com",
    "2. Mis flujos → Nuevo flujo → Flujo de nube instantáneo",
    "3. Nombre: CITRO - Notificaciones",
    "4. Desencadenador: Al recibir una solicitud HTTP",
    "5. Importar los pasos descritos abajo",
    "6. Guardar y copiar la URL del desencadenador HTTP",
    "7. Pegarla en config-m365.js → powerAutomate.flowUrl"
  ],
  
  "flujo_pasos": [
    {
      "paso": 1,
      "nombre": "Desencadenador HTTP",
      "tipo": "Request - When a HTTP request is received",
      "esquema_body": {
        "type": "object",
        "properties": {
          "folio":      { "type": "string" },
          "tipo":       { "type": "string" },
          "solicitante":{ "type": "string" },
          "email":      { "type": "string" },
          "pdfUrl":     { "type": "string" }
        }
      }
    },
    {
      "paso": 2,
      "nombre": "Publicar en canal de Teams",
      "tipo": "Microsoft Teams - Post a message in a chat or channel",
      "configuracion": {
        "tipo_publicacion": "Channel",
        "equipo": "CITRO - Consejo Técnico",
        "canal": "Solicitudes",
        "mensaje": "🔔 **Nueva Solicitud Recibida**\n\n**Folio:** @{triggerBody()?['folio']}\n**Tipo:** @{triggerBody()?['tipo']}\n**Solicitante:** @{triggerBody()?['solicitante']}\n**Email:** @{triggerBody()?['email']}\n\n[Ver PDF](@{triggerBody()?['pdfUrl']})"
      }
    },
    {
      "paso": 3,
      "nombre": "Agregar al calendario del equipo",
      "tipo": "Office 365 Outlook - Create event",
      "configuracion": {
        "calendario": "Consejo Técnico CITRO",
        "asunto": "Revisar: @{triggerBody()?['folio']} — @{triggerBody()?['tipo']}",
        "inicio": "@{addDays(utcNow(), 7)}",
        "fin": "@{addHours(addDays(utcNow(), 7), 1)}",
        "cuerpo": "Solicitud pendiente de revisión.\n\nFolio: @{triggerBody()?['folio']}\nSolicitante: @{triggerBody()?['solicitante']}",
        "recordatorio": 1440
      }
    },
    {
      "paso": 4,
      "nombre": "Respuesta HTTP",
      "tipo": "Request - Response",
      "configuracion": {
        "status_code": 200,
        "body": { "success": true, "message": "Notificación enviada" }
      }
    }
  ],

  "flujo_sharepoint_aprobacion": {
    "_descripcion": "Flujo adicional: Notificar al usuario cuando Admin cambia el estado en SharePoint",
    "pasos": [
      {
        "paso": 1,
        "nombre": "Desencadenador SharePoint",
        "tipo": "SharePoint - When an item is modified",
        "configuracion": {
          "sitio": "URL de tu sitio SharePoint",
          "lista": "SolicitudesCITRO"
        }
      },
      {
        "paso": 2,
        "nombre": "Condición",
        "tipo": "Condition",
        "expresion": "triggerBody()?['Estado'] != 'Pendiente'",
        "descripcion": "Solo continuar si el estado cambió de Pendiente"
      },
      {
        "paso": 3,
        "nombre": "Enviar email de notificación",
        "tipo": "Office 365 Outlook - Send an email",
        "configuracion": {
          "para": "@{triggerBody()?['EmailSolicitante']}",
          "asunto": "CITRO — Actualización de solicitud @{triggerBody()?['Folio']}",
          "cuerpo": "Su solicitud ha sido actualizada.\n\nFolio: @{triggerBody()?['Folio']}\nEstado: @{triggerBody()?['Estado']}\nMonto Autorizado: $@{triggerBody()?['MontoAutorizado']} MXN\nNotas: @{triggerBody()?['NotasCT']}"
        }
      }
    ]
  }
}
