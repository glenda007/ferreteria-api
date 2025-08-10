const clientesData = require('../mock-data/clientes.data');

let clientes = [...clientesData];

const getAllClientes = () => {
  return clientes;
};

const getClienteById = (id) => {
  return clientes.find(c => c.id === id);
};

const createCliente = (clienteData) => {
  const newCliente = {
    id: `cli-${Date.now()}`,
    ...clienteData,
    fechaRegistro: new Date().toISOString()
  };
  clientes.push(newCliente);
  return newCliente;
};

const updateCliente = (id, clienteData) => {
  const index = clientes.findIndex(c => c.id === id);
  if (index === -1) return null;
  
  clientes[index] = {
    ...clientes[index],
    ...clienteData
  };
  
  return clientes[index];
};

const deleteCliente = (id) => {
  const index = clientes.findIndex(c => c.id === id);
  if (index === -1) return null;
  
  const deletedCliente = clientes[index];
  clientes = clientes.filter(c => c.id !== id);
  return deletedCliente;
};

module.exports = {
  getAllClientes,
  getClienteById,
  createCliente,
  updateCliente,
  deleteCliente
};