import express from "express";
import pizzaRoutes from "./router/pizzaRoutes.js";
import userRoutes from "./router/usersRoutes.js";

const PORT = 6969;
const app = express();
app.use(express.json());
app.use("/fidesz", pizzaRoutes);
app.use("/users", userRoutes);
app.listen(PORT, () => {
  console.log("app is litening on port: ", PORT);
});
