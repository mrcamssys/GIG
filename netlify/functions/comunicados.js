const GRAPH_ROOT = "https://graph.microsoft.com/v1.0";
const DRIVE_ID = "b!HnZCy75dd06x8SNrciHnDJt71-nvT2JHtNdFkebfUX0nHBuVStrEQaMvfCcvgcoA";

const FOLDERS = [
  { id: "01YFUOFGULE7TMAEFDYZF3OWT5KKZKBC4F", name: "Comunicados de rectoría" },
  { id: "01YFUOFGSCJBRIYZ7HEBHIDGNEYELZSS52", name: "Comunicados a padres" }
];

exports.handler = async (event) => {
  if (event.httpMethod !== "GET") {
    return response(405, { message: "Método no permitido." });
  }

  const { MS_TENANT_ID: tenantId, MS_CLIENT_ID: clientId, MS_CLIENT_SECRET: clientSecret } = process.env;
  const missingVariables = [
    !tenantId && "MS_TENANT_ID",
    !clientId && "MS_CLIENT_ID",
    !clientSecret && "MS_CLIENT_SECRET"
  ].filter(Boolean);
  if (missingVariables.length) {
    return response(503, {
      message: "El servicio de comunicados aún no está configurado.",
      missingVariables
    });
  }

  try {
    const tokenResponse = await fetch(`https://login.microsoftonline.com/${tenantId}/oauth2/v2.0/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        scope: "https://graph.microsoft.com/.default",
        grant_type: "client_credentials"
      })
    });

    if (!tokenResponse.ok) {
      console.error("Microsoft identity token request failed", tokenResponse.status);
      return response(502, { message: "No fue posible conectar con OneDrive." });
    }

    const { access_token: accessToken } = await tokenResponse.json();
    const folders = await Promise.all(FOLDERS.map(async (folder) => {
      const url = new URL(`${GRAPH_ROOT}/drives/${DRIVE_ID}/items/${folder.id}/children`);
      url.searchParams.set("$select", "id,name,webUrl,lastModifiedDateTime,file,folder,size");
      url.searchParams.set("$orderby", "lastModifiedDateTime desc");
      url.searchParams.set("$top", "50");

      const filesResponse = await fetch(url, {
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      if (!filesResponse.ok) {
        console.error("Microsoft Graph folder request failed", folder.id, filesResponse.status);
        throw new Error("No fue posible leer una carpeta de comunicados.");
      }

      const { value = [] } = await filesResponse.json();
      return {
        ...folder,
        documents: value
          .filter((item) => item.file)
          .map((item) => ({
            id: item.id,
            name: item.name,
            webUrl: item.webUrl,
            lastModifiedDateTime: item.lastModifiedDateTime,
            size: item.size
          }))
          .sort((a, b) => new Date(b.lastModifiedDateTime) - new Date(a.lastModifiedDateTime))
      };
    }));

    return response(200, { folders }, { "Cache-Control": "public, max-age=120, s-maxage=120" });
  } catch (error) {
    console.error("Unable to load OneDrive communications", error.message);
    return response(502, { message: "No fue posible cargar los comunicados. Intenta de nuevo más tarde." });
  }
};

function response(statusCode, body, headers = {}) {
  return {
    statusCode,
    headers: { "Content-Type": "application/json; charset=utf-8", ...headers },
    body: JSON.stringify(body)
  };
}
