import db from "./data.js";

db.prepare(
  "CREATE TABLE IF NOT EXISTS pizzas (id INTEGER PRIMARY KEY AUTOINCREMENT, nev TEXT, leiras TEXT, ar INTEGER, imageUrl TEXT)",
).run();

export const getAllPizza = () => db.prepare("SELECT * FROM pizzas").all();

export const getPizzaById = (id) =>
  db.prepare("SELECT * FROM pizzas WHERE ID = ?").get(id);

export const createPizza = (nev, leiras, ar, imageUrl) =>
  db
    .prepare("INSERT INTO pizzas (nev,leiras,ar,imageUrl1) VALUES (?,?,?,?)")
    .run(nev, leiras, ar, imageUrl);

export const editPizza = (id, nev, leiras, ar, imageUrl) =>
  db
    .prepare(
      "UPDATE pizzas SET nev =?, leiras =?, ar=?, imageUrl=? WHERE id=?",
    )
    .run(nev, leiras, ar, imageUrl, id);

export const deletePizza = (id) =>
  db.prepare("DELETE FROM pizzas WHERE id =?").run(id);

export const changePrice = (id, ar) =>
  db.prepare("UPDATE pizzas SET ar = ? WHERE id =?").run(ar, id);
