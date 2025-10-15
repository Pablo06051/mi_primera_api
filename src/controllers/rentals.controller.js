import rentals from "../data/rentalsData.js";

// Listar todos
export const getAllRentals = (req, res) => {
  res.json(rentals);
};

// Obtener por ID
export const getRentalById = (req, res) => {
  const id = Number(req.params.id);
  const rental = rentals.find(r => r.id === id);
  if (!rental) {
    return res.status(404).json({ message: "Rental no encontrado" });
  }
  res.json(rental);
};

// Crear nuevo
export const createRental = (req, res) => {
  const { vehicleId, customerId, startDate, endDate } = req.body;

  if (!vehicleId || !customerId || !startDate || !endDate) {
    return res.status(400).json({ message: "Faltan campos requeridos" });
  }

  const newRental = {
    id: rentals.length + 1,
    vehicleId,
    customerId,
    startDate,
    endDate
  };

  rentals.push(newRental);
  res.status(201).json(newRental);
};

// Actualizar
export const updateRental = (req, res) => {
  const id = Number(req.params.id);
  const rental = rentals.find(r => r.id === id);

  if (!rental) {
    return res.status(404).json({ message: "Rental no encontrado" });
  }

  const { vehicleId, customerId, startDate, endDate } = req.body;

  if (!vehicleId || !customerId || !startDate || !endDate) {
    return res.status(400).json({ message: "Faltan campos requeridos" });
  }

  rental.vehicleId = vehicleId;
  rental.customerId = customerId;
  rental.startDate = startDate;
  rental.endDate = endDate;

  res.json(rental);
};

// Eliminar
export const deleteRental = (req, res) => {
  const id = Number(req.params.id);
  const index = rentals.findIndex(r => r.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Rental no encontrado" });
  }

  const deleted = rentals.splice(index, 1);
  res.json({ message: "Rental eliminado", deleted });
};
