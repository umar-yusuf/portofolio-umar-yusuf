export function compressImageFile(
  file,
  { maxWidth = 1200, quality = 0.8, preserveAlpha = false } = {}
) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('File harus berupa gambar (JPG, PNG, WebP, atau SVG).'));
      return;
    }

    // Keep tiny SVG files intact (e.g., logos / favicon)
    if (file.type === 'image/svg+xml' && file.size <= 150 * 1024) {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Gagal membaca file SVG.'));
      reader.onload = () => resolve(String(reader.result));
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format gambar tidak dapat dimuat.'));
      img.onload = () => {
        const maxDimension = Math.max(maxWidth, 1200);
        const scaleW = img.width > maxWidth ? maxWidth / img.width : 1;
        const scaleH = img.height > maxDimension ? maxDimension / img.height : 1;
        const scale = Math.min(scaleW, scaleH);
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Browser tidak mendukung pemrosesan gambar (canvas).'));
          return;
        }

        if (!preserveAlpha) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, width, height);
        }

        ctx.drawImage(img, 0, 0, width, height);

        const mime = preserveAlpha ? 'image/webp' : 'image/jpeg';
        let dataUrl = canvas.toDataURL(mime, quality);
        if (!dataUrl || !dataUrl.startsWith('data:image/')) {
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }
        if (!dataUrl || !dataUrl.startsWith('data:image/')) {
          reject(new Error('Gagal mengompres gambar. Coba format JPG atau PNG.'));
          return;
        }
        resolve(dataUrl);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function downloadTextFile(filename, content, mimeType = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
