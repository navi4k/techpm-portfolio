const ASSET_CDN_BASE = 'https://assets.effipm.cloud';
const ASSET_BUCKET_BASE = 'http://46.202.177.237:9000';
const ASSET_PROXY_BASE = 'https://wsrv.nl/?url=';

function stripKnownPrefixes(input: string): string {
  const trimmed = input.trim();
  const knownPrefixes = [
    `${ASSET_CDN_BASE}/`,
    `${ASSET_BUCKET_BASE}/`,
    `${ASSET_PROXY_BASE}${ASSET_BUCKET_BASE}/`,
  ];

  for (const prefix of knownPrefixes) {
    if (trimmed.startsWith(prefix)) {
      return trimmed.slice(prefix.length);
    }
  }

  return trimmed;
}

export function getAssetCandidates(input?: string | null): string[] {
  if (!input) return [];

  const trimmed = input.trim();
  const normalized = stripKnownPrefixes(trimmed).replace(/^\/+/, '');
  if (!normalized) return [];

  if (/^https?:\/\//i.test(trimmed) && normalized === trimmed) {
    return [trimmed];
  }

  return [
    `${ASSET_PROXY_BASE}${ASSET_BUCKET_BASE}/${normalized}`,
    `${ASSET_CDN_BASE}/${normalized}`,
    `${ASSET_BUCKET_BASE}/${normalized}`,
  ];
}

export function getPrimaryAssetUrl(input?: string | null): string {
  return getAssetCandidates(input)[0] || '';
}
