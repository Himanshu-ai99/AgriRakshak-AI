import type { Language } from "../types";

export interface ProcessedImage {
  base64: string;
  mimeType: string;
  previewUrl: string;
}

const IMAGE_EXT_REGEX = /\.(jpe?g|png|webp|gif|bmp)$/i;
const MAX_RAW_FILE_BYTES = 25 * 1024 * 1024;

export async function processImageFile(
  file: File,
  language: Language = "en"
): Promise<ProcessedImage> {
  const hasImageMime = file.type.startsWith("image/");
  const hasImageExt = file.type === "" && IMAGE_EXT_REGEX.test(file.name);

  if (!hasImageMime && !hasImageExt) {
    throw new Error(
      language === "hi"
        ? "कृपया सही फ़ोटो चुनें (JPG, PNG या WebP)।"
        : "Please choose a valid image file (JPG, PNG, or WebP)."
    );
  }

  if (file.size === 0) {
    throw new Error(
      language === "hi"
        ? "चुनी गई फ़ोटो खाली या खराब है। कृपया दूसरी फ़ोटो चुनें।"
        : "The selected image file is empty. Please choose another photo."
    );
  }

  if (file.size > MAX_RAW_FILE_BYTES) {
    throw new Error(
      language === "hi"
        ? "फ़ोटो बहुत बड़ी है (25MB से अधिक)। कृपया छोटी फ़ोटो चुनें।"
        : "The selected image is too large (over 25MB). Please choose a smaller photo."
    );
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () =>
      reject(
        new Error(
          language === "hi"
            ? "चुनी गई फ़ोटो पढ़ी नहीं जा सकी।"
            : "Could not read the selected image file."
        )
      );
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const img = new Image();
      img.onerror = () =>
        reject(
          new Error(
            language === "hi"
              ? "यह फ़ोटो खुल नहीं पाई। कृपया दूसरी साफ़ फ़ोटो चुनें।"
              : "Could not decode the selected image. Please choose a clear JPG or PNG photo."
          )
        );
      img.onload = () => {
        if (img.width === 0 || img.height === 0) {
          reject(
            new Error(
              language === "hi"
                ? "फ़ोटो का आकार मान्य नहीं है।"
                : "The selected image has invalid dimensions."
            )
          );
          return;
        }

        const maxDimension = 1280;
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(
            new Error(
              language === "hi"
                ? "फ़ोटो अपलोड के लिए तैयार नहीं हो सकी।"
                : "Unable to prepare image for upload."
            )
          );
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.85);
        const commaIndex = compressedDataUrl.indexOf(",");
        const base64 = commaIndex !== -1 ? compressedDataUrl.slice(commaIndex + 1) : compressedDataUrl;

        resolve({
          base64,
          mimeType: "image/jpeg",
          previewUrl: compressedDataUrl,
        });
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}
