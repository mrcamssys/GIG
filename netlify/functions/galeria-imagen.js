
const GRAPH_ROOT = "https://graph.microsoft.com/v1.0";

const DRIVE_ID =
  "b!HnZCy75dd06x8SNrciHnDJt71-nvT2JHtNdFkebfUX0nHBuVStrEQaMvfCcvgcoA";

const GALLERY_FOLDER_ID =
  "01YFUOFGWSTDXXRCF3G5C2NGXFTSR5KP2Z";

exports.handler = async (event) => {
  const itemId = event.queryStringParameters?.id;

  if (event.httpMethod !== "GET" || !itemId) {
    return {
      statusCode: event.httpMethod === "GET" ? 400 : 405,
      headers: {
        "Content-Type": "application/json; charset=utf-8"
      },
      body: JSON.stringify({
        message: "Solicitud de imagen inválida."
      })
    };
  }

  const {
    MS_TENANT_ID: tenantId,
    MS_CLIENT_ID: clientId,
    MS_CLIENT_SECRET: clientSecret
  } = process.env;

  if (!tenantId || !clientId || !clientSecret) {
    return {
      statusCode: 503,
      body: "Servicio de imágenes no configurado."
    };
  }

  try {
    // 1. Obtener token de Microsoft
    const tokenResponse = await fetch(
      `https://login.microsoftonline.com/${encodeURIComponent(tenantId)}/oauth2/v2.0/token`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: new URLSearchParams({
          client_id: clientId,
          client_secret: clientSecret,
          scope: "https://graph.microsoft.com/.default",
          grant_type: "client_credentials"
        })
      }
    );

    if (!tokenResponse.ok) {
      throw new Error(
        `Token request failed: ${tokenResponse.status}`
      );
    }

    const { access_token: accessToken } =
      await tokenResponse.json();

    if (!accessToken) {
      throw new Error("Missing access token");
    }

    // 2. Consultar información de la imagen
    const itemResponse = await fetch(
      `${GRAPH_ROOT}/drives/${encodeURIComponent(DRIVE_ID)}/items/${encodeURIComponent(itemId)}?$select=id,parentReference,file`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      }
    );

    if (!itemResponse.ok) {
      throw new Error(
        `Gallery item lookup failed: ${itemResponse.status}`
      );
    }

    const item = await itemResponse.json();

    // 3. Validar que pertenezca a la carpeta correcta
    if (
      !item.file ||
      item.parentReference?.id !== GALLERY_FOLDER_ID
    ) {
      return {
        statusCode: 404,
        body: "Imagen no encontrada."
      };
    }

    // 4. Solicitar contenido de imagen a Graph
    const graphResponse = await fetch(
      `${GRAPH_ROOT}/drives/${encodeURIComponent(DRIVE_ID)}/items/${encodeURIComponent(itemId)}/content`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`
        },
        redirect: "manual"
      }
    );

    const imageLocation =
      graphResponse.headers.get("location");

    // 5. Redireccionar al recurso temporal de Microsoft
    if (
      graphResponse.status >= 300 &&
      graphResponse.status < 400 &&
      imageLocation
    ) {
      return {
        statusCode: 302,
        headers: {
          Location: imageLocation,
          "Cache-Control": "public, max-age=300"
        },
        body: ""
      };
    }

    throw new Error(
      `Graph image request failed: ${graphResponse.status}`
    );

  } catch (error) {
    console.error(
      "Unable to load gallery image:",
      error.message
    );

    return {
      statusCode: 502,
      headers: {
        "Content-Type": "application/json; charset=utf-8"
      },
      body: JSON.stringify({
        message: "No fue posible cargar la imagen."
      })
    };
  }
};
