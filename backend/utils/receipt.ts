// A receipt arrives as a base64 data URL (JPG, PNG or PDF, max 5MB)
const MAX_BYTES = 5 * 1024 * 1024;

// The first characters show the real file type
const startOf: Record<string, string> = {
  'image/jpeg': '/9j/',
  'image/png': 'iVBORw0KGgo',
  'application/pdf': 'JVBERi',
};

export const isValidReceipt = (value: unknown): value is string => {
  if (typeof value !== 'string' || value.length > MAX_BYTES * 1.4) return false;

  const comma = value.indexOf(',');
  const type = /^data:(image\/jpeg|image\/png|application\/pdf);base64$/.exec(value.slice(0, comma))?.[1];
  if (!type) return false;

  const data = value.slice(comma + 1);
  return (
    data.startsWith(startOf[type]) &&
    /^[A-Za-z0-9+/]+={0,2}$/.test(data) &&
    Buffer.byteLength(data, 'base64') <= MAX_BYTES
  );
};
