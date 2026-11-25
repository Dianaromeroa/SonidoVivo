import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import Admin from "./Admin.jsx";

const crearProducto = vi.fn(async () => ({ ok: true }));
const actualizarProducto = vi.fn(async () => ({ ok: true }));
const eliminarProducto = vi.fn(async () => ({ ok: true }));
const actualizarEstadoPedido = vi.fn(async () => ({ ok: true }));

vi.mock("../context/StoreContext.jsx", () => ({
  useStore: () => ({
    productos: [{ id: "GA001", nombre: "Guitarra", categoria: "Guitarras", marca: "Yamaha", modelo: "F310", precio: 129990, stock: 8, descripcion: "Prueba" }],
    pedidos: [{ id: "SV-000001", fecha: "2026-10-16T12:00:00.000Z", estado: "Confirmado", total: 129990, cliente: { nombre: "Ana Música", correo: "ana@sonidovivo.cl", telefono: "+56 9 1234 5678", direccion: "Perfil antiguo 100", comuna: "Quilpué" }, entrega: { nombre: "Ana para recepción", correo: "recepcion@sonidovivo.cl", direccion: "Calle Marina 123", comuna: "Viña del Mar" }, items: [{ id: "GA001", nombre: "Guitarra", marca: "Yamaha", modelo: "F310", precio: 129990, cantidad: 1 }] }], crearProducto, actualizarProducto, eliminarProducto, actualizarEstadoPedido,
  }),
}));

describe("Admin", () => {
  it("mantiene el foco y el contenido al escribir en el formulario de producto", async () => {
    render(<Admin />);
    fireEvent.click(screen.getByRole("button", { name: /Nuevo producto/ }));
    const formulario = within(screen.getByRole("dialog", { name: "Nuevo producto" }));
    await waitFor(() => expect(formulario.getByRole("button", { name: "Cerrar formulario" })).toHaveFocus());
    const codigo = formulario.getByLabelText("Código");
    codigo.focus();
    fireEvent.change(codigo, { target: { value: "G" } });
    await waitFor(() => expect(codigo).toHaveFocus());
    fireEvent.change(codigo, { target: { value: "GA" } });
    expect(codigo).toHaveValue("GA");
    expect(codigo).toHaveFocus();
  });

  it("envía un nuevo producto con el campo de imagen reservado vacío", async () => {
    render(<Admin />);
    fireEvent.click(screen.getByRole("button", { name: /Nuevo producto/ }));
    const formulario = within(screen.getByRole("dialog", { name: "Nuevo producto" }));
    fireEvent.change(formulario.getByLabelText("Código"), { target: { value: "te001" } });
    fireEvent.change(formulario.getByLabelText("Nombre"), { target: { value: "Teclado" } });
    fireEvent.change(formulario.getByLabelText("Categoría"), { target: { value: "Teclados" } });
    fireEvent.change(formulario.getByLabelText("Marca"), { target: { value: "Yamaha" } });
    fireEvent.change(formulario.getByLabelText("Modelo"), { target: { value: "PSR" } });
    fireEvent.change(formulario.getByLabelText("Precio (CLP)"), { target: { value: "299990" } });
    fireEvent.change(formulario.getByLabelText("Stock"), { target: { value: "4" } });
    fireEvent.click(formulario.getByRole("button", { name: "Crear producto" }));
    await waitFor(() => expect(crearProducto).toHaveBeenCalledWith(expect.objectContaining({ id: "te001", imagen: "" })));
  });

  it("confirma la eliminación mediante un modal accesible", async () => {
    render(<Admin />);
    fireEvent.click(screen.getByRole("button", { name: "Eliminar" }));
    expect(screen.getByRole("dialog", { name: "Eliminar producto" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Eliminar producto" }));
    await waitFor(() => expect(eliminarProducto).toHaveBeenCalledWith("GA001"));
  });

  it("permite revisar el despacho y exige confirmación antes de avanzar un pedido", async () => {
    render(<Admin />);
    fireEvent.click(screen.getByRole("button", { name: "Ver detalle" }));
    expect(screen.getByRole("dialog", { name: "Detalle de despacho" })).toBeInTheDocument();
    expect(screen.getByText("Ana Música")).toBeInTheDocument();
    expect(screen.getByText("ana@sonidovivo.cl")).toBeInTheDocument();
    expect(screen.getByText("+56 9 1234 5678")).toBeInTheDocument();
    expect(screen.getByText("Calle Marina 123")).toBeInTheDocument();
    expect(screen.getByText("Viña del Mar")).toBeInTheDocument();
    expect(screen.queryByText("Perfil antiguo 100")).not.toBeInTheDocument();
    expect(screen.queryByText("Ana para recepción")).not.toBeInTheDocument();
    expect(screen.queryByText("recepcion@sonidovivo.cl")).not.toBeInTheDocument();
    expect(screen.getAllByText("Guitarra").length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("button", { name: "Avanzar a Preparación" }));
    expect(screen.getByRole("dialog", { name: "¿Avanzar este pedido?" })).toBeInTheDocument();
    expect(actualizarEstadoPedido).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Sí, avanzar pedido" }));
    await waitFor(() => expect(actualizarEstadoPedido).toHaveBeenCalledWith("SV-000001", "Preparación"));
  });
});