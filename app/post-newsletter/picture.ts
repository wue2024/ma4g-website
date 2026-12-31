const maxWidth = 1400;
// Next.js doesn't accept more than 1 MB at once.
const maxBytes = 900_000;

// Shrinks a picture in the browser and turns it into a JPEG, which every email app can show.
export async function toSmallJpeg(file: File) {
  const picture = await createImageBitmap(file);
  const scale = Math.min(1, maxWidth / picture.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(picture.width * scale);
  canvas.height = Math.round(picture.height * scale);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("This browser can't resize pictures");
  // JPEGs can't be see-through, so put white behind the picture.
  context.fillStyle = "white";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(picture, 0, 0, canvas.width, canvas.height);

  for (const quality of [0.9, 0.75, 0.6, 0.4]) {
    const jpeg = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", quality),
    );
    if (jpeg && jpeg.size <= maxBytes) return jpeg;
  }
  throw new Error("The picture is too big");
}
