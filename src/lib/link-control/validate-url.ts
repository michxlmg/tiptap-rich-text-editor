export const validateUrl = (url: string): string | null => {
  if (!url || typeof url !== 'string') {
    return null;
  }

  if (/^[a-z][a-z0-9+.-]*:/.test(url)) {
    try {
      new URL(url);
      return url;
    } catch {
      console.error('URL con protocolo inválido:', url);
      return null;
    }
  }

  const finalUrl = `https://${url}`;

  try {
    new URL(finalUrl);
    return finalUrl;
  } catch {
    console.error('URL inválida después de añadir https:', finalUrl);
    return null;
  }
};
