export const validateImageUrl = (url: string): Promise<boolean> => {
  return new Promise(resolve => {
    if (!url || typeof url !== 'string') {
      return resolve(false);
    }

    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = url;
  });
};
