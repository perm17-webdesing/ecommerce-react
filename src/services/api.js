import { products } from "../data/products";

// Simula la latencia de una API real
const DELAY = 450;

export const getProducts = (categoryId) =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve(categoryId ? products.filter((p) => p.category === categoryId) : products);
    }, DELAY);
  });

export const getProductById = (id) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      const product = products.find((p) => p.id === id);
      product ? resolve(product) : reject(new Error("Producto no encontrado"));
    }, DELAY);
  });

// Genera un código de pedido legible, p. ej. OHM-4K7Q2D
export const createOrder = (order) =>
  new Promise((resolve) => {
    setTimeout(() => {
      const code = "OHM-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      resolve({ ...order, id: code, date: new Date().toISOString() });
    }, DELAY * 2);
  });
