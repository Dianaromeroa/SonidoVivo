import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import VendedorMensajes from "./VendedorMensajes.jsx";

vi.mock("../services/sonidoVivoApi.js", () => ({
  listarMensajes: vi.fn(async () => [{ id: "1", tipo: "reparacion", nombre: "Ana", correo: "ana@correo.cl", descripcion: "Cambio de cuerdas", fecha: "2026-10-16T12:00:00.000Z", estado: "Solicitud recibida" }]),
  responderMensaje: vi.fn(async (mensaje, respuesta) => ({ ...mensaje, respuesta, fechaRespuesta: "2026-11-24T12:30:00.000Z", estado: "Respondido" })),
}));

describe("VendedorMensajes", () => {
  it("consulta la bandeja remota y registra una respuesta", async () => {
    render(<VendedorMensajes />);
    await waitFor(() => expect(screen.getByRole("button", { name: "Responder" })).toBeInTheDocument());
    fireEvent.click(screen.getByRole("button", { name: "Responder" }));
    fireEvent.change(screen.getByLabelText("Respuesta"), { target: { value: "Agenda disponible el lunes." } });
    fireEvent.click(screen.getByRole("button", { name: "Enviar respuesta" }));
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Respuesta enviada y guardada correctamente."));
    expect(screen.getByText("Respondido")).toBeInTheDocument();
    expect(screen.getByText("Agenda disponible el lunes.")).toBeInTheDocument();
    expect(screen.queryByLabelText("Respuesta")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Enviar respuesta" })).not.toBeInTheDocument();
  });
});