import { readFile, writeFile } from "node:fs/promises";

const configFile = new URL(
  "../client/src/content/visitor-map.json",
  import.meta.url,
);
const imageFile = new URL(
  "../client/public/assets/visitor-map-snapshot.png",
  import.meta.url,
);
const config = JSON.parse(await readFile(configFile, "utf8"));
const { homepage } = JSON.parse(
  await readFile(new URL("../package.json", import.meta.url), "utf8"),
);
const imageUrl = new URL("/assets/visitor-map-snapshot.png", homepage);
const metadataUrl = new URL("/assets/visitor-map-state.json", homepage);
const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const pngEnd = Buffer.from([0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130]);

function request(url, headers) {
  return fetch(url, {
    cache: "no-store",
    redirect: "error",
    headers,
    signal: AbortSignal.timeout(12000),
  });
}

async function downloadMap(url, headers) {
  const response = await request(url, headers);
  const contentType = response.headers.get("content-type")?.split(";")[0];
  if (!response.ok || contentType !== "image/png") {
    throw new Error(`Expected a PNG map, received HTTP ${response.status}.`);
  }
  const image = Buffer.from(await response.arrayBuffer());
  if (
    image.length < 45 ||
    !image.subarray(0, 8).equals(pngSignature) ||
    image.toString("ascii", 12, 16) !== "IHDR" ||
    image.readUInt32BE(16) !== 400 ||
    image.readUInt32BE(20) !== 208 ||
    !image.subarray(-12).equals(pngEnd)
  ) {
    throw new Error("The returned image is not a complete 400 × 208 visitor map.");
  }
  return image;
}

async function restorePublishedSnapshot() {
  metadataUrl.searchParams.set("run", process.env.GITHUB_RUN_ID ?? Date.now());
  const response = await request(metadataUrl);
  if (response.status === 404) {
    // Before the first refresh the published map was the checked-in seed.
    const publishedImage = await downloadMap(imageUrl);
    if (!publishedImage.equals(await readFile(imageFile))) {
      throw new Error(
        "Published snapshot metadata is missing. The current map was left online.",
      );
    }
    return { image: publishedImage, capturedAt: config.snapshotCapturedAt };
  }
  if (!response.ok) {
    throw new Error(
      `Could not read the published snapshot metadata (HTTP ${response.status}).`,
    );
  }
  const { snapshotCapturedAt: capturedAt } = await response.json();
  if (typeof capturedAt !== "string" || !Number.isFinite(Date.parse(capturedAt))) {
    throw new Error("The published snapshot has an invalid capture date.");
  }
  imageUrl.searchParams.set("v", capturedAt);
  imageUrl.searchParams.set("run", process.env.GITHUB_RUN_ID ?? Date.now());
  return { image: await downloadMap(imageUrl), capturedAt };
}

let snapshot;
if (process.env.REFRESH_VISITOR_MAP === "true") {
  try {
    snapshot = {
      image: await downloadMap(config.liveImageUrl, {
        Referer: new URL(homepage).href,
      }),
      capturedAt: new Date().toISOString(),
    };
    console.log(`Refreshed visitor map snapshot at ${snapshot.capturedAt}.`);
  } catch (error) {
    console.warn(
      `MapMyVisitors refresh failed. Keeping the published snapshot. ${error.message}`,
    );
  }
}

if (!snapshot) {
  snapshot = await restorePublishedSnapshot();
  console.log(`Retained published visitor map snapshot from ${snapshot.capturedAt}.`);
}

await writeFile(imageFile, snapshot.image);
config.snapshotCapturedAt = snapshot.capturedAt;
await writeFile(configFile, `${JSON.stringify(config, null, 2)}\n`);
