export interface CloudinaryImage {
  public_id: string;
  url: string;
  thumbUrl: string;
  width: number;
  height: number;
  alt: string;
}

const cloudName = import.meta.env.CLOUDINARY_CLOUD_NAME;
const apiKey = import.meta.env.CLOUDINARY_API_KEY;
const apiSecret = import.meta.env.CLOUDINARY_API_SECRET;

/** Erzeugt eine optimierte Cloudinary-URL für eine bestimmte Breite */
export function buildCloudinaryUrl(publicId: string, width = 1200): string {
  return `https://res.cloudinary.com/${cloudName}/image/upload/f_auto,q_auto,w_${width}/${publicId}`;
}

/** Lädt alle Bilder aus einem bestimmten Cloudinary-Ordner (z. B. "galerie" oder "events/sommerfest") */
export async function getImagesFromFolder(folder: string): Promise<CloudinaryImage[]> {
  if (!cloudName || !apiKey || !apiSecret) {
    console.warn("Cloudinary-Zugangsdaten in .env fehlen.");
    return [];
  }

  const auth = Buffer.from(`${apiKey}:${apiSecret}`).toString("base64");
  const endpoint = `https://api.cloudinary.com/v1_1/${cloudName}/resources/by_asset_folder?asset_folder=${encodeURIComponent(folder)}&max_results=200`;

  const res = await fetch(endpoint, {
    headers: {
      Authorization: `Basic ${auth}`,
    },
  });

  if (!res.ok) {
    console.error(`Cloudinary-Fehler (${res.status}):`, await res.text());
    return [];
  }

  const data = await res.json();

  return (data.resources ?? [])
    .filter((item: any) => item.resource_type === "image")
    .map((item: any) => ({
      public_id: item.public_id,
      url: buildCloudinaryUrl(item.public_id, 1600),      // Großansicht
      thumbUrl: buildCloudinaryUrl(item.public_id, 800),  // Schnell ladende Vorschau
      width: item.width,
      height: item.height,
      alt: item.display_name?.replace(/[-_]/g, " ") || "Talbachhof Bossert",
    }));
}

/**
 * Lädt alle Bilder aus einem Stammordner inkl. aller Unterordner
 * und schließt Ordner aus, deren Pfad bestimmte Begriffe enthält.
 */
export async function getGalleryImages(
  rootFolder = "Talbachhof",
  excludeKeywords: string[] = ["schleppertreff", "sonstiges"]
): Promise<CloudinaryImage[]> {
  if (!cloudName || !apiKey || !apiSecret) {
    console.warn("Cloudinary-Zugangsdaten in .env fehlen.");
    return [];
  }

  const auth = Buffer.from(`${apiKey}:${apiSecret}`).toString("base64");
  const endpoint = `https://api.cloudinary.com/v1_1/${cloudName}/resources/search`;

  const allResources: any[] = [];
  let nextCursor: string | undefined = undefined;

  // Schleife holt bei Bedarf auch mehr als 500 Bilder sauber ab
  do {
    const body: Record<string, any> = {
      expression: `resource_type:image AND asset_folder:${rootFolder}/*`,
      sort_by: [{ created_at: "desc" }],
      max_results: 500,
    };
    if (nextCursor) body.next_cursor = nextCursor;

    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      console.error(`Cloudinary Search-Fehler (${res.status}):`, await res.text());
      break;
    }

    const data = await res.json();
    allResources.push(...(data.resources ?? []));
    nextCursor = data.next_cursor;
  } while (nextCursor);

  return allResources
    .filter((item) => {
      const folder = (item.asset_folder ?? "").toLowerCase();
      return !excludeKeywords.some((keyword) => folder.includes(keyword.toLowerCase()));
    })
    .map((item) => ({
      public_id: item.public_id,
      url: buildCloudinaryUrl(item.public_id, 1600),
      thumbUrl: buildCloudinaryUrl(item.public_id, 800),
      width: item.width,
      height: item.height,
      alt: item.display_name?.replace(/[-_]/g, " ") || "Talbachhof Bossert",
    }));
}