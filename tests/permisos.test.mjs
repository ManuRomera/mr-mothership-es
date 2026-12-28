import test from "node:test";
import assert from "node:assert/strict";
import { validarPeticion as v } from "../scripts/permisos.js";

const E = "system.other.stress.value";
test("se permite lo que hacen los botones", () => {
  assert.deepEqual(v("danio", { danio: 12, aa: true, arma: "Revólver", efecto: "Gunshot", distancia: false }), { danio: 12, aa: true, distancia: false, arma: "Revólver", efecto: "Gunshot" });
  assert.equal(v("estres", -1), -1);
  assert.deepEqual(v("modificar", { campo: E, val: 1, tirada: null }), { campo: E, val: 1, tirada: null });
  assert.deepEqual(v("modificar", { campo: E, val: null, tirada: "-1d10" }), { campo: E, val: null, tirada: "-1d10" });
  assert.equal(v("quitar", "llamas"), "llamas");
  assert.equal(v("miedo", "nota"), "nota");
});
test("se rechaza todo lo demás", () => {
  for (const [a, d] of [["danio", { danio: "<img>" }], ["danio", { danio: -5 }], ["danio", null], ["estres", 50], ["modificar", { campo: "system.health.value", val: -99, tirada: null }],
    ["modificar", { campo: E, val: 99, tirada: null }], ["modificar", { campo: E, val: null, tirada: "1d6+@x" }], ["modificar", { campo: E, val: null, tirada: null }], ["quitar", "otra"], ["constructor", {}], [undefined, 1]])
    assert.equal(v(a, d), undefined, `${a} ${JSON.stringify(d)}`);
});
