const clienteService = require('../services/clientes.service');

const getAllClientes = async (req, res, next) => {
  try {
    const clientes = await clienteService.getAllClientes();
    res.status(200).json(clientes);
  } catch (error) {
    next(error);
  }
};

const getClienteById = async (req, res, next) => {
  try {
    const cliente = await clienteService.getClienteById(req.params.id);
    if (!cliente) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }
    res.status(200).json(cliente);
  } catch (error) {
    next(error);
  }
};

const createCliente = async (req, res, next) => {
  try {
    if (!req.body.nombre || !req.body.telefono) {
      return res.status(400).json({ error: 'Nombre y teléfono son obligatorios' });
    }
    const newCliente = await clienteService.createCliente(req.body);
    res.status(201).json(newCliente);
  } catch (error) {
    next(error);
  }
};

const updateCliente = async (req, res, next) => {
  try {
    const updatedCliente = await clienteService.updateCliente(req.params.id, req.body);
    if (!updatedCliente) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }
    res.status(200).json(updatedCliente);
  } catch (error) {
    next(error);
  }
};

const deleteCliente = async (req, res, next) => {
  try {
    const deletedCliente = await clienteService.deleteCliente(req.params.id);
    if (!deletedCliente) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllClientes,
  getClienteById,
  createCliente,
  updateCliente,
  deleteCliente
};