const UPLOAD_SEGMENT = "/image/upload/";

/** Uploads straight from the browser using the unsigned "twitter-clone" preset. */
export async function uploadImageToCloudinary(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "twitter-clone");

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`,
    {
      method: "POST",
      body: formData,
    },
  );

  if (!response.ok) {
    throw new Error("Failed to upload image");
  }

  const data = await response.json();
  return data.secure_url;
}

export function isCloudinaryUrl(src: string) {
  return (
    src.startsWith("https://res.cloudinary.com/") &&
    src.includes(UPLOAD_SEGMENT)
  );
}

/** Adds resize and automatic format/quality transformations to a delivery URL. */
export function cloudinaryUrl(src: string, width: number) {
  return src.replace(
    UPLOAD_SEGMENT,
    `${UPLOAD_SEGMENT}c_limit,w_${width}/f_auto/q_auto/`,
  );
}
