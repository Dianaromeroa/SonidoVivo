import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { AuthProvider } from "../context/AuthContext.jsx";
import Perfil from "./Perfil.jsx";

vi.mock("../services/sonidoVivoApi.js", () => ({
  listarMisMensajes: vi.fn(async () => [{ id: "12", tipo: "contacto", estado: "Respondido", fecha: "2026-11-24T12:00:00.000Z", mensaje: "Necesito ayuda con mi pedido.", respuesta: "Revisaremos tu pedido hoy." }]),
}));

describe("Perfil", () => {
  it("muestra al cliente la respuesta de sus mensajes", async () => {
    localStorage.setItem("sonidoVivo.sesion", JSON.stringify({ nombre: "Ana", correo: "ana@sonidovivo.cl", rol: "CLIENTE" }));
    render(<AuthProvider><Perfil /></AuthProvider>);
    await waitFor(() => expect(screen.getByText("Sonido Vivo")).toBeInTheDocument());
    expect(screen.getByText("Tú")).toBeInTheDocument();
    expect(screen.getByText("Revisaremos tu pedido hoy.")).toBeInTheDocument();
  });
});