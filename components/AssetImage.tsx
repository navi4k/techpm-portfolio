import React, { useEffect, useMemo, useState } from 'react';
import { getAssetCandidates } from '../lib/assetUrls.ts';

interface AssetImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src?: string | null;
  fallbackSrc?: string;
}

const AssetImage: React.FC<AssetImageProps> = ({ src, fallbackSrc, alt = '', ...props }) => {
  const candidates = useMemo(() => {
    const resolved = getAssetCandidates(src);
    if (resolved.length > 0) return resolved;
    return fallbackSrc ? [fallbackSrc] : [];
  }, [fallbackSrc, src]);

  const [candidateIndex, setCandidateIndex] = useState(0);

  useEffect(() => {
    setCandidateIndex(0);
  }, [src, fallbackSrc]);

  if (candidates.length === 0) {
    return null;
  }

  return (
    <img
      {...props}
      src={candidates[candidateIndex]}
      alt={alt}
      onError={(event) => {
        if (candidateIndex < candidates.length - 1) {
          setCandidateIndex((prev) => prev + 1);
          return;
        }

        props.onError?.(event);
      }}
    />
  );
};

export default AssetImage;
