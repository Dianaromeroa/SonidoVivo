import { describe, expect, it } from "vitest";
import { rutaImagenProducto } from "./ImagenProducto.jsx";

describe("rutaImagenProducto", () => {
  it("usa la imagen configurada y normaliza rutas relativas", () => {
    expect(rutaImagenProducto({ id: "GA001", imagen: "productos/personalizada.webp" })).toBe("/productos/personalizada.webp");
    expect(rutaImagenProducto({ id: "GA001", imagen: "/productos/personalizada.webp" })).toBe("/productos/personalizada.webp");
  });

  it("usa el código del producto como fallback para recursos estáticos", () => {
    expect(rutaImagenProducto({ id: "GA001", imagen: "" })).toBe("/productos/ga001.webp");
  });
});