export const CATEGORIES = [
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty / Gourmet Pizzas",
  "Sides & Appetizers",
  "Beverages & Desserts",
];

const IMGBB_API_KEY =
  process.env.NEXT_PUBLIC_IMGBB_KEY || "75d614f2cf0c4b0e83ce8ca0ce87bf7c";

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export async function uploadImage(file) {
  if (!file) {
    throw new Error("Please select an image file");
  }

  try {
    const fd = new FormData();
    fd.append("image", file);

    const res = await fetch(
      `https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`,
      {
        method: "POST",
        body: fd,
      }
    );

    const json = await res.json();
    if (res.ok && json?.success && json?.data?.url) {
      return json.data.url;
    }
  } catch {
   
  }

 
  return await fileToDataUrl(file);
}