export const gcd = (a: number, b: number): number =>
  b === 0 ? a : gcd(b, a % b);

export const getAspectRatio = (width: number, height: number): string => {
  const divisor = gcd(width, height);
  return `${width / divisor}:${height / divisor}`;
};

export const getOrientation = (width: number, height: number): string => {
  if (width > height) return "Landscape";
  if (height > width) return "Portrait";
  return "Square";
};

export const formatSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

export const getContainedSize = (width: number, height: number, maxSize: number) => {
  const scale = Math.min(1, maxSize / width, maxSize / height);
  return {
    width: Math.round(width * scale),
    height: Math.round(height * scale),
  };
};
