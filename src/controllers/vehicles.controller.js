import vehicles from "../data/vehiclesData.js";

// Listar todos
export const getAllVehicles = (req, res) => {
  res.json(vehicles);
};

// Obtener por ID
export const getVehicleById = (req, res) => {
  const id = Number(req.params.id);
  const vehicle = vehicles.find(v => v.id === id);
  if (!vehicle) {
    return res.status(404).json({ message: "Vehicle no encontrado" });
  }
  res.json(vehicle);
};

// Crear nuevo
export const createVehicle = (req, res) => {
  const { brand, model, year, dailyRate, status } = req.body;
  if (!brand || !model || !year || !dailyRate || !status) {
    return res.status(400).json({ message: "Faltan campos requeridos" });
  }

  const newVehicle = {
    id: vehicles.length + 1,
    brand,
    model,
    year,
    dailyRate,
    status
  };

  vehicles.push(newVehicle);
  res.status(201).json(newVehicle);
};

// Actualizar
export const updateVehicle = (req, res) => {
  const id = Number(req.params.id);
  const vehicle = vehicles.find(v => v.id === id);
  if (!vehicle) {
    return res.status(404).json({ message: "Vehicle no encontrado" });
  }

  const { brand, model, year, dailyRate, status } = req.body;
  if (!brand || !model || !year || !dailyRate || !status) {
    return res.status(400).json({ message: "Faltan campos requeridos" });
  }

  vehicle.brand = brand;
  vehicle.model = model;
  vehicle.year = year;
  vehicle.dailyRate = dailyRate;
  vehicle.status = status;

  res.json(vehicle);
};

// Eliminar
export const deleteVehicle = (req, res) => {
  const id = Number(req.params.id);
  const index = vehicles.findIndex(v => v.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Vehicle no encontrado" });
  }

  const deleted = vehicles.splice(index, 1);
  res.json({ message: "Vehicle eliminado", deleted });
};
