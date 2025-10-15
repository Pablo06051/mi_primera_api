import express from "express";
import vehiclesRoutes from "./src/routes/vehicles.routes.js";
import customersRoutes from "./src/routes/customers.routes.js";
import rentalsRoutes from "./src/routes/rentals.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Registrar rutas
app.use("/api/vehicles", vehiclesRoutes);
app.use("/api/customers", customersRoutes);
app.use("/api/rentals", rentalsRoutes);

app.get("/", (req, res) => {
  res.send("🚗 Rent-a-Car API funcionando correctamente!");
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
