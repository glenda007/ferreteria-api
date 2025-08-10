const ventaService = require('../services/ventas.service');

const getAllVentas = async (req, res, next) => {
  try {
    const ventas = await ventaService.getAllVentas();
    res.status(200).json(ventas);
  } catch (error) {
    next(error);
  }
};

const getVentaById = async (req, res, next) => {
  try {
    const venta = await ventaService.getVentaById(req.params.id);
    if (!venta) {
      return res.status(404).json({ error: 'Venta no encontrada' });
    }
    res.status(200).json(venta);
  } catch (error) {
    next(error);
  }
};

const createVenta = async (req, res, next) => {
  try {
    if (!req.body.clienteId || !req.body.productos || !Array.isArray(req.body.productos)) {
      return res.status(400).json({ error: 'Datos de venta incompletos o inválidos' });
    }
    
    const newVenta = await ventaService.createVenta(req.body);
    res.status(201).json(newVenta);
  } catch (error) {
    next(error);
  }
};

const updateVenta = async (req, res, next) => {
  try {
    const updatedVenta = await ventaService.updateVenta(req.params.id, req.body);
    if (!updatedVenta) {
      return res.status(404).json({ error: 'Venta no encontrada' });
    }
    res.status(200).json(updatedVenta);
  } catch (error) {
    next(error);
  }
};

const deleteVenta = async (req, res, next) => {
  try {
    const deletedVenta = await ventaService.deleteVenta(req.params.id);
    if (!deletedVenta) {
      return res.status(404).json({ error: 'Venta no encontrada' });
    }
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllVentas,
  getVentaById,
  createVenta,
  updateVenta,
  deleteVenta
};