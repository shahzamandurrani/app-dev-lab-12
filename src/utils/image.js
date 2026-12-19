// Given: do not edit. Shrinks a picked image for the project form.
export const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
export const MAX_UPLOAD = 10 * 1024 * 1024; // 10 MB before shrinking
const MAX_SIDE = 800; // px, longest side after shrinking

// Reads the picked file, draws it onto a canvas no bigger than MAX_SIDE,
// and returns it as a JPEG data URL (~100 KB) small enough for localStorage.
export function shrinkToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read that file'));
    reader.onload = () => {
      // No canvas to draw on (as in the test browser): keep the file as it is.
      if (!document.createElement('canvas').getContext('2d')) {
        resolve(reader.result);
        return;
      }
      const img = new Image();
      img.onerror = () => reject(new Error('That file is not a readable image'));
      img.onload = () => {
        const scale = Math.min(1, MAX_SIDE / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#fff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
