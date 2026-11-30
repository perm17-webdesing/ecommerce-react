// Cada categoría toma el color de una banda del código de resistencias
export const categories = [
  { id: "celulares", name: "Celulares", tint: "#CFEAD6", band: "#2E8B57" },
  { id: "computacion", name: "Computación", tint: "#D3E2F4", band: "#2F6FD0" },
  { id: "audio", name: "Audio", tint: "#E3D9F5", band: "#7A4FD0" },
  { id: "gaming", name: "Gaming", tint: "#F6D5CC", band: "#D2452B" },
  { id: "relojes", name: "Relojes", tint: "#FAEAB4", band: "#B98B00" },
  { id: "accesorios", name: "Accesorios", tint: "#E8DFD5", band: "#8A5A3B" },
];

export const getCategory = (id) => categories.find((c) => c.id === id);
