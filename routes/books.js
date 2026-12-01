import express from "express";
import db from "../db.js"; // ../ subir una carpeta
import {
  prepararLibro,
  comprobarLibroAutor,
  prepararnombre,
} from "../utils.js";

const router = express.Router();

router.post("/add", async (req, res) => {
 
  if( typeof req.body.title !== "string" || typeof req.body.author !== "string" || typeof req.body.genre  !== "string"  ){
     return res.status(400).json({
      error: "llena bien los campos",
    });
  }
   const libro = prepararLibro(req.body.title, req.body.author, req.body.genre);

  if (!comprobarLibroAutor(libro)) {
    return res.status(400).json({
      error: "debes llenar los campos",
    });
  }

  try {
    const result = await db.query(
      "INSERT INTO books (title, author, genre) VALUES ($1, $2, $3) RETURNING *",
      [libro.title, libro.author, libro.genre],
    );

    return res.status(201).json({
      mensaje: "libro agregado",
      libro: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Error del servidor" });
  }

  //Post/Redirect/Get (PRG). res.redirect("/");
  //console.log(req.body);
});

router.delete("/delete/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);//params obtiene los parametros de la ruta /:id
    if (id <= 0 || Number.isInteger(id) !== true) {
      console.log("id no valida");
      return res.status(400).json({
        error: "id no válida",
      });
    }
    const result = await db.query(
      "DELETE FROM books WHERE id = $1 RETURNING *",
      [id],
    );
    console.log(result.rowCount);
    if (result.rowCount === 0) {
      return res.status(404).json({
        error: "No se encontro el libro",
      });
    }

    console.log(result.rowCount);
    console.log(req.params.id);

    return res.status(200).json({
      mensaje: "libro eliminado correctamente",
      libro: result.rows[0],
    });
  } catch (error) {
    console.error(error);
   res.status(500).json({
      error: "Error del servidor",
    });
  }
});

router.get("/edit", async (req, res) => {
   

  try {

    const id = Number(req.query.id);//query porque estoy necesitando el dato de sql
    if (id <= 0 || Number.isInteger(id) !== true) {
      console.log("id no valida");
      return res.status(400).json({
        error: "id no válida",
      });
    }
    const result = await db.query("SELECT * FROM books WHERE id = $1", [id]);
    const book = result.rows[0];
    if (!book) {
     return res.status(404).json({
        error: "No se encontro el libro",
      });
    }
    res.render("edit.ejs", { book: book });
    console.log(result.rowCount);
  } catch (error) {
    console.error(error);
   res.status(500).json({
      error: "Error del servidor",
    });
  }
});

router.patch("/edit", async (req, res) => {
  const id = Number(req.body.id);

   if( typeof req.body.title !== "string" || typeof req.body.author !== "string" || typeof req.body.genre  !== "string"  ){
     return res.status(400).json({
      error: "llena bien los campos",
    });
  }
  const libro = prepararLibro(req.body.title, req.body.author, req.body.genre);

  if (!comprobarLibroAutor(libro)) {
     return res.status(400).json({
      error: "debes llenar los campos",
    });
  }

   if (id <= 0 || Number.isInteger(id) !== true) {
      console.log("id no valida");
      return res.status(400).json({
        error: "id no válida",
      });
    }

  try {
    const result = await db.query(
      "UPDATE books SET title = $1, author = $2, genre = $3 WHERE id = $4 RETURNING *",
      [libro.title, libro.author, libro.genre, id],
    );
    if (result.rowCount === 0) {
      return res.status(404).json({
        error: "No se encontro el libro",
      });
    }

    return res.status(200).json({
      mensaje: "Libro actualizado",
      libro: result.rows[0],
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Error del servidor",
    });
  }
  
  
});





router.get("/prueba", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM books");

    if (result.rowCount === 0) {
      return res.status(404).json({
        error: "No hay libros en la biblio teca",
      });
    }

    console.log(result.rowCount);

    return res.status(200).json({
      mensaje: "libros se muestran correctamente ",
      libro: result.rows[0],
      libros: result.rows,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Error del servidor",
    });
  }
});

export default router;
