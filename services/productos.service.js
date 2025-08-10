const productosData = require('../mock-data/productos.data');

let productos = [...productosData];

const getAllProductos = () => {
  return productos;
};

const getProductoById = (id) => {
  return productos.find(p => p.id === id);
};

const createProducto = (productoData) => {
  const newProducto = {
    id: `prod-${Date.now()}`,
    ...productoData,
    fechaCreacion: new Date().toISOString()
  };
  productos.push(newProducto);
  return newProducto;
};

const updateProducto = (id, productoData) => {
  const index = productos.findIndex(p => p.id === id);
  if (index === -1) return null;
  
  productos[index] = {
    ...productos[index],
    ...productoData
  };
  
  return productos[index];
};

const deleteProducto = (id) => {
  const index = productos.findIndex(p => p.id === id);
  if (index === -1) return null;
  
  const deletedProducto = productos[index];
  productos = productos.filter(p => p.id !== id);
  return deletedProducto;
};

module.exports = {
  getAllProductos,
  getProductoById,
  createProducto,
  updateProducto,
  deleteProducto
};