import customers from "../data/customersData.js";

// Listar todos
export const getAllCustomers = (req, res) => {
  res.json(customers);
};

// Obtener por ID
export const getCustomerById = (req, res) => {
  const id = Number(req.params.id);
  const customer = customers.find(c => c.id === id);
  if (!customer) {
    return res.status(404).json({ message: "Customer no encontrado" });
  }
  res.json(customer);
};

// Crear nuevo
export const createCustomer = (req, res) => {
  const { name, licenseNumber, email, phone } = req.body;
  if (!name || !licenseNumber || !email || !phone) {
    return res.status(400).json({ message: "Faltan campos requeridos" });
  }

  const newCustomer = {
    id: customers.length + 1,
    name,
    licenseNumber,
    email,
    phone
  };

  customers.push(newCustomer);
  res.status(201).json(newCustomer);
};

// Actualizar
export const updateCustomer = (req, res) => {
  const id = Number(req.params.id);
  const customer = customers.find(c => c.id === id);
  if (!customer) {
    return res.status(404).json({ message: "Customer no encontrado" });
  }

  const { name, licenseNumber, email, phone } = req.body;
  if (!name || !licenseNumber || !email || !phone) {
    return res.status(400).json({ message: "Faltan campos requeridos" });
  }

  customer.name = name;
  customer.licenseNumber = licenseNumber;
  customer.email = email;
  customer.phone = phone;

  res.json(customer);
};

// Eliminar
export const deleteCustomer = (req, res) => {
  const id = Number(req.params.id);
  const index = customers.findIndex(c => c.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Customer no encontrado" });
  }

  const deleted = customers.splice(index, 1);
  res.json({ message: "Customer eliminado", deleted });
};
