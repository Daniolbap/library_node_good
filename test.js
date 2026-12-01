import test from "node:test";
import assert from "node:assert/strict";



test("express responde con 400 con ID 400", async () => {
const id_Persona= 999999;
  const responsePersonas = await fetch(  `http://localhost:3000/delete/${id_Persona}`, {
    method: "DELETE",
  });

  const dataPersonas = await responsePersonas.json();

  assert.strictEqual(responsePersonas.status, 404);
});

test("express responde  bien a get/prueba", async () => {

  const responsePersonas = await fetch(  `http://localhost:3000/prueba`);

  const dataPersonas = await responsePersonas.json();
 
  assert.strictEqual(responsePersonas.status, 200);
  //console.log(dataPersonas.libros);
 assert.strictEqual(Array.isArray(dataPersonas), true)
});
