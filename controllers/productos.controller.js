const productoService = require('../services/productos.service');

const getAllProductos = async (req, res, next) => {
  try {
    const productos = await productoService.getAllProductos();
    res.status(200).json(productos);
  } catch (error) {
    next(error);
  }
};

const getProductoById = async (req, res, next) => {
  try {
    const producto = await productoService.getProductoById(req.params.id);
    if (!producto) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.status(200).json(producto);
  } catch (error) {
    next(error);
  }
};

const createProducto = async (req, res, next) => {
  try {
    if (!req.body.nombre || !req.body.precio || !req.body.stock) {
      return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }
    const newProducto = await productoService.createProducto(req.body);
    res.status(201).json(newProducto);
  } catch (error) {
    next(error);
  }
};

const updateProducto = async (req, res, next) => {
  try {
    const updatedProducto = await productoService.updateProducto(req.params.id, req.body);
    if (!updatedProducto) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.status(200).json(updatedProducto);
  } catch (error) {
    next(error);
  }
};

const deleteProducto = async (req, res, next) => {
  try {
    const deletedProducto = await productoService.deleteProducto(req.params.id);
    if (!deletedProducto) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllProductos,
  getProductoById,
  createProducto,
  updateProducto,
  deleteProducto
};