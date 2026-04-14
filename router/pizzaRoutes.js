import express from "express";
import * as Pizza from "../data/pizza.js";

const router = express.Router();

router.get("/pizzak", (req, res) => {
  const pizzas = Pizza.getAllPizza();
  res.json(pizzas);
});

router.get("/pizzak/:id", (req, res) => {
  const id = req.params.id;
  const pizza = Pizza.getPizzaById(id);
  if (!pizza) {
    res.status(404).json({ message: "pizza nem talalhato" });
  }
  res.json(pizza);
});

router.post("/pizzak", (req, res) => {
  const { nev, leiras, ar, imageUrl } = req.body;
  if (!nev || !leiras || !ar || !imageUrl) {
    return res.status(400).json({ message: "missing fields" });
  }
  const result = Pizza.createPizza(nev, leiras, ar, imageUrl);
  res.status(201).json({ message: "pizza sikeresen letrehozva" });
});

router.put("/pizzak/:id", (req, res) => {
  const id = req.params.id;
  const pizza = Pizza.getPizzaById(id);
  if (!pizza) return res.status(404).json({ message: "pizza nem talalhato" });
  let { nev, leiras, ar, imageUrl } = req.body;
  if (!nev) nev = pizza.nev;
  if (!leiras) leiras = pizza.leiras;
  if (!ar) ar = pizza.ar;
  if (!imageUrl) imageUrl = pizza.imageUrl;
  Pizza.editPizza(id, nev, leiras, ar, imageUrl);
  res.json({ message: "sikeres modositas" });
});

router.delete("/pizzak/:id", (req, res) => {
  const id = req.params.id;
  const pizza = Pizza.getPizzaById(id);
  if (!pizza) return res.status(404).json({ message: "pizza nem talalhato" });
  Pizza.deletePizza(id);
  res.status(200).json({ message: "sikeres torles" });
});

router.patch("/price/:id", (req, res) => {
  const id = req.params.id;
  const { newPrice } = req.body;
  const pizza = Pizza.getPizzaById(id);
  if (!pizza)
    return res.status(404).message({ message: "pizza nem talalhato" });
  Pizza.changePrice(id, newPrice);
  res.status(200).json({ message: "sikeres modositas" });
});

export default router;
