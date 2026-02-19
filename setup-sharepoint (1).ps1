{
  "schema": "https://schema.management.azure.com/providers/Microsoft.Logic/schemas/2016-06-01/workflowdefinition.json#",
  "description": "CITRO — Flujo principal de notificaciones. Recibe solicitud del frontend, crea evento en Outlook y notifica al Consejo Técnico.",
  "triggers": {
    "manual": {
      "type": "Request",
      "kind": "Http",
      "inputs": {
        "schema": {
          "type": "object",
          "properties": {
            "folio":       { "type": "string" },
            "tipo":        { "type": "string" },
            "solicitante": { "type": "string" },
            "email":       { "type": "string" },
            "pdfUrl":      { "type": "string" },
            "fechaInicio": { "type": "string" },
            "fechaFin":    { "type": "string" },
            "monto":       { "type": "number" }
          }
        }
      }
    }
  },
  "actions": {
    "Enviar_email_admin": {
      "type": "ApiConnection",
      "runAfter": {},
      "inputs": {
        "host": { "connection": { "name": "@parameters('$connections')['office365']['connectionId']" } },
        "method": "post",
        "path": "/v2/Mail",
        "body": {
          "To": "CORREO_ADMIN@uv.mx",
          "Subject": "CITRO — Nueva Solicitud: @{triggerBody()?['folio']}",
          "Body": "<h2 style='color:#0078D4'>📬 Nueva Solicitud CITRO</h2><table border='1' cellpadding='8' style='border-collapse:collapse'><tr><td><b>Folio</b></td><td>@{triggerBody()?['folio']}</td></tr><tr><td><b>Tipo</b></td><td>@{triggerBody()?['tipo']}</td></tr><tr><td><b>Solicitante</b></td><td>@{triggerBody()?['solicitante']}</td></tr><tr><td><b>Email</b></td><td>@{triggerBody()?['email']}</td></tr><tr><td><b>Monto</b></td><td>$@{triggerBody()?['monto']} MXN</td></tr></table><br><a href='@{triggerBody()?['pdfUrl']}' style='background:#0078D4;color:white;padding:10px 20px;text-decoration:none;border-radius:4px'>Ver PDF en SharePoint</a>",
          "Importance": "High",
          "IsHtml": true
        }
      }
    },
    "Respuesta_OK": {
      "type": "Response",
      "runAfter": { "Enviar_email_admin": ["Succeeded"] },
      "inputs": {
        "statusCode": 200,
        "body": { "success": true, "folio": "@{triggerBody()?['folio']}" }
      }
    }
  }
}
