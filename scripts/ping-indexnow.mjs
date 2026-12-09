const HOST = "nevox.pro";
const KEY = "099bfd3dbdf74e528d438144c424a58a";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;

async function main() {
  const smRes = await fetch(SITEMAP_URL);
  if (!smRes.ok) {
    throw new Error(`Failed to fetch sitemap (${smRes.status})`);
  }
  const xml = await smRes.text();
  const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());

  if (urlList.length === 0) {
    throw new Error("No URLs found in sitemap.xml");
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  const body = await res.text();
  console.log(`IndexNow status: ${res.status} (${urlList.length} URLs submitted)`);
  if (body) console.log(body);
  if (!res.ok && res.status !== 202) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
