
const GRAPH_ROOT = "https://graph.microsoft.com/v1.0";

const DRIVE_ID =
  "b!HnZCy75dd06x8SNrciHnDJt71-nvT2JHtNdFkebfUX0nHBuVStrEQaMvfCcvgcoA";

const FOLDERS = [
  {
    id: "01YFUOFGULE7TMAEFDYZF3OWT5KKZKBC4F",
    name: "Comunicados de rectoría"
  },
  {
    id: "01YFUOFGSCJBRIYZ7HEBHIDGNEYELZSS52",
    name: "Comunicados a padres"
  }
];

// Carpeta de fotografías dentro del OneDrive institucional
const GALLERY_PATH = "Compartidos/galeria";

// Límite de solicitudes simultáneas
const LINK_CONCURRENCY = 5;

exports.handler = async (event) => {
  if (event.httpMethod !== "GET") {
    return response(
      405,
      { message: "Método no permitido." },
      { Allow: "GET" }
    );
  }

  const {
    MS_TENANT_ID: tenantId,
    MS_CLIENT_ID: clientId,
    MS_CLIENT_SECRET: clientSecret
  } = process.env;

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
    const accessToken = await getAccessToken({
      tenantId,
      clientId,
      clientSecret
    });

    // ==========================================
    // 1. OBTENER COMUNICADOS
    // ==========================================

    const folders = await Promise.all(
      FOLDERS.map(async (folder) => {
        const items = await getFolderItems(
          folder.id,
          accessToken
        );

        const files = items.filter(
          (item) => item.file
        );

        const documents = await mapWithConcurrency(
          files,
          LINK_CONCURRENCY,
          async (item) => {
            const publicLink =
              await createAnonymousViewLink(
                item.id,
                accessToken
              );

            return {
              id: item.id,
              name: item.name,
              webUrl: publicLink,
              publicLinkAvailable: Boolean(publicLink),
              lastModifiedDateTime:
                item.lastModifiedDateTime,
              size: item.size
            };
          }
        );

        documents.sort(
          (a, b) =>
            new Date(b.lastModifiedDateTime) -
            new Date(a.lastModifiedDateTime)
        );

        return {
          ...folder,
          documents
        };
      })
    );

    // ==========================================
    // 2. OBTENER GALERÍA DE IMÁGENES
    // ==========================================

    const gallery = await getGallery(
      GALLERY_PATH,
      accessToken
    );

    // ==========================================
    // 3. RESPUESTA DE LA API
    // ==========================================

    return response(
      200,
      {
        folders,
        gallery
      },
      {
        "Cache-Control": "public, max-age=120, s-maxage=120"
      }
    );

  } catch (error) {
    console.error(
      "Unable to load OneDrive communications",
      error.message
    );

    return response(502, {
      message:
        "No fue posible cargar los comunicados. Intenta de nuevo más tarde."
    });
  }
};

// ==========================================
// AUTENTICACIÓN MICROSOFT GRAPH
// ==========================================

async function getAccessToken({
  tenantId,
  clientId,
  clientSecret
}) {
  const tokenResponse = await fetch(
    `https://login.microsoftonline.com/${encodeURIComponent(
      tenantId
    )}/oauth2/v2.0/token`,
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
    console.error(
      "Microsoft identity token request failed",
      tokenResponse.status
    );

    throw new Error("Token request failed");
  }

  const tokenData = await tokenResponse.json();

  if (!tokenData.access_token) {
    throw new Error(
      "Microsoft identity did not return an access token"
    );
  }

  return tokenData.access_token;
}

// ==========================================
// OBTENER ARCHIVOS DE CARPETA POR ID
// ==========================================

async function getFolderItems(folderId, accessToken) {
  const items = [];

  let nextUrl = new URL(
    `${GRAPH_ROOT}/drives/${encodeURIComponent(
      DRIVE_ID
    )}/items/${encodeURIComponent(folderId)}/children`
  );

  nextUrl.searchParams.set(
    "$select",
    "id,name,lastModifiedDateTime,file,folder,size"
  );

  nextUrl.searchParams.set(
    "$orderby",
    "lastModifiedDateTime desc"
  );

  nextUrl.searchParams.set("$top", "200");

  while (nextUrl) {
    const pageResponse = await fetchGraph(
      nextUrl.toString(),
      accessToken
    );

    if (!pageResponse.ok) {
      console.error(
        "Microsoft Graph folder request failed",
        folderId,
        pageResponse.status
      );

      throw new Error("Folder request failed");
    }

    const page = await pageResponse.json();

    items.push(...(page.value || []));

    nextUrl = page["@odata.nextLink"] || null;
  }

  return items;
}

// ==========================================
// GALERÍA DE IMÁGENES
// ==========================================

async function getGallery(folderPath, accessToken) {
  try {
    const items = await getFolderItemsByPath(
      folderPath,
      accessToken
    );

    // Filtrar exclusivamente archivos de imagen
    const images = items.filter((item) => {
      if (!item.file) {
        return false;
      }

      const mimeType = (
        item.file.mimeType || ""
      ).toLowerCase();

      const extension = (
        item.name || ""
      ).split(".").pop().toLowerCase();

      return (
        mimeType.startsWith("image/") ||
        [
          "jpg",
          "jpeg",
          "png",
          "gif",
          "webp",
          "bmp",
          "heic"
        ].includes(extension)
      );
    });

    // Crear vínculos públicos de lectura
    const photos = await mapWithConcurrency(
      images,
      LINK_CONCURRENCY,
      async (item) => {
        const publicLink =
          await createAnonymousViewLink(
            item.id,
            accessToken
          );

        return {
          id: item.id,
          name: item.name,
          webUrl: publicLink,
          imageUrl: `/.netlify/functions/galeria-imagen?id=${encodeURIComponent(item.id)}`,
          publicLinkAvailable: Boolean(publicLink),
          lastModifiedDateTime:
            item.lastModifiedDateTime,
          size: item.size,
          mimeType: item.file?.mimeType || null
        };
      }
    );

    photos.sort(
      (a, b) =>
        new Date(b.lastModifiedDateTime) -
        new Date(a.lastModifiedDateTime)
    );

    return {
      name: "Galería institucional",
      path: folderPath,
      available: true,
      photos
    };

  } catch (error) {
    console.error(
      "Unable to load image gallery",
      folderPath,
      error.message
    );

    return {
      name: "Galería institucional",
      path: folderPath,
      available: false,
      photos: [],
      message:
        "No fue posible acceder a la carpeta de imágenes."
    };
  }
}

// ==========================================
// OBTENER CARPETA POR RUTA
// ==========================================

async function getFolderItemsByPath(
  folderPath,
  accessToken
) {
  const encodedPath = folderPath
    .split("/")
    .map((segment) =>
      encodeURIComponent(segment)
    )
    .join("/");

  const items = [];

  let nextUrl = new URL(
    `${GRAPH_ROOT}/drives/${encodeURIComponent(
      DRIVE_ID
    )}/root:/${encodedPath}:/children`
  );

  nextUrl.searchParams.set(
    "$select",
    "id,name,lastModifiedDateTime,file,folder,size"
  );

  nextUrl.searchParams.set(
    "$orderby",
    "lastModifiedDateTime desc"
  );

  nextUrl.searchParams.set("$top", "200");

  while (nextUrl) {
    const pageResponse = await fetchGraph(
      nextUrl.toString(),
      accessToken
    );

    if (!pageResponse.ok) {
      console.error(
        "Microsoft Graph gallery request failed",
        pageResponse.status
      );

      throw new Error("Gallery folder request failed");
    }

    const page = await pageResponse.json();

    items.push(...(page.value || []));

    nextUrl = page["@odata.nextLink"] || null;
  }

  return items;
}

// ==========================================
// CREAR ENLACE PÚBLICO DE SOLO LECTURA
// ==========================================

async function createAnonymousViewLink(
  itemId,
  accessToken
) {
  const url =
    `${GRAPH_ROOT}/drives/${encodeURIComponent(
      DRIVE_ID
    )}/items/${encodeURIComponent(
      itemId
    )}/createLink`;

  try {
    const linkResponse = await fetchGraph(
      url,
      accessToken,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          type: "view",
          scope: "anonymous"
        })
      }
    );

    if (!linkResponse.ok) {
      console.error(
        "Could not create anonymous link",
        itemId,
        linkResponse.status
      );

      return null;
    }

    const permission = await linkResponse.json();

    return (
      permission &&
      permission.link &&
      permission.link.webUrl
    )
      ? permission.link.webUrl
      : null;

  } catch (error) {
    console.error(
      "Anonymous link request failed",
      itemId,
      error.message
    );

    return null;
  }
}

// ==========================================
// SOLICITUDES A MICROSOFT GRAPH
// ==========================================

async function fetchGraph(
  url,
  accessToken,
  options = {}
) {
  const headers = {
    Authorization: `Bearer ${accessToken}`,
    ...(options.headers || {})
  };

  return fetch(url, {
    ...options,
    headers
  });
}

// ==========================================
// CONTROL DE CONCURRENCIA
// ==========================================

async function mapWithConcurrency(
  items,
  limit,
  mapper
) {
  const results = new Array(items.length);

  let nextIndex = 0;

  async function worker() {
    while (true) {
      const currentIndex = nextIndex++;

      if (currentIndex >= items.length) {
        return;
      }

      results[currentIndex] = await mapper(
        items[currentIndex],
        currentIndex
      );
    }
  }

  const workerCount = Math.min(
    limit,
    items.length
  );

  await Promise.all(
    Array.from(
      { length: workerCount },
      () => worker()
    )
  );

  return results;
}

// ==========================================
// RESPUESTA HTTP
// ==========================================

function response(
  statusCode,
  body,
  headers = {}
) {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...headers
    },
    body: JSON.stringify(body)
  };
}
