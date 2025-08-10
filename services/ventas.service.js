const ventasData = require('../mock-data/ventas.data');
const productosService = require('./productos.service');

let ventas = [...ventasData];

const getAllVentas = () => {
  return ventas;
};

const getVentaById = (id) => {
  return ventas.find(v => v.id === id);
};

const createVenta = async (ventaData) => {
  // Calcular total
  const total = ventaData.productos.reduce((sum, item) => {
    return sum + (item.precioUnitario * item.cantidad);
  }, 0);
  
  // Actualizar stock de productos
  for (const item of ventaData.productos) {
    const producto = productosService.getProductoById(item.productoId);
    if (producto) {
      producto.stock -= item.cantidad;
      productosService.updateProducto(item.productoId, producto);
    }
  }
  
  const newVenta = {
    id: `venta-${Date.now()}`,
    ...ventaData,
    total,
    fechaVenta: new Date().toISOString(),
    estado: ventaData.estado || 'pendiente'
  };
  
  ventas.push(newVenta);
  return newVenta;
};

const updateVenta = (id, ventaData) => {
  const index = ventas.findIndex(v => v.id === id);
  if (index === -1) return null;
  
  // Si se actualizan productos, recalcular total
  if (ventaData.productos) {
    ventaData.total = ventaData.productos.reduce((sum, item) => {
      return sum + (item.precioUnitario * item.cantidad);
    }, 0);
  }
  
  ventas[index] = {
    ...ventas[index],
    ...ventaData
  };
  
  return ventas[index];
};

const deleteVenta = (id) => {
  const index = ventas.findIndex(v => v.id === id);
  if (index === -1) return null;
  
  const deletedVenta = ventas[index];
  ventas = ventas.filter(v => v.id !== id);
  return deletedVenta;
};

module.exports = {
  getAllVentas,
  getVentaById,
  createVenta,
  updateVenta,
  deleteVenta
};