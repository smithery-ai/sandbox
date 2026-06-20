export function buildBucketUrl({ bucket, key, base = "https://r2.example.com" } = {}) {
  if (!bucket) throw new Error("bucket is required");
  const url = new URL(base);
  url.pathname = key ? `/${bucket}/${key}` : `/${bucket}`;
  return url.toString();
}
