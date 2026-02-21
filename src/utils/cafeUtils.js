export const isHttpUrl = (value = '') => /^https?:\/\//i.test(value);

export const toMapUrl = (location = '') => {
  if (!location) return '';
  return isHttpUrl(location)
    ? location
    : `https://maps.google.com/?q=${encodeURIComponent(location)}`;
};

export const isCafeOpenNow = (openingHours) => {
  if (!openingHours) return true;

  const match = openingHours.match(/(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})/);
  if (!match) return true;

  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const openMinutes = parseInt(match[1], 10) * 60 + parseInt(match[2], 10);
  const closeMinutes = parseInt(match[3], 10) * 60 + parseInt(match[4], 10);

  if (openMinutes < closeMinutes) {
    return nowMinutes >= openMinutes && nowMinutes < closeMinutes;
  }

  return nowMinutes >= openMinutes || nowMinutes < closeMinutes;
};
