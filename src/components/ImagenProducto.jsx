import { useEffect, useState } from "react";

export function rutaImagenProducto(producto) {
  const imagen = producto.imagen?.trim();
  if (imagen) return imagen.startsWith("/") || /^https?:\/\//i.test(imagen) ? imagen : `/${imagen}`;
  return `/productos/${String(producto.id || producto.codigo || "").toLowerCase()}.webp`;
}

export default function ImagenProducto({ producto, alt, className = "", fallbackClassName = "" }) {
  const imagen = rutaImagenProducto(producto);
  const [conError, setConError] = useState(false);

  useEffect(() => {
    setConError(false);
  }, [imagen]);

  if (conError) return <div className={fallbackClassName} aria-hidden="true">♫</div>;

  return <img className={className} src={imagen} alt={alt || `${producto.nombre} ${producto.marca} ${producto.modelo}`} loading="lazy" onError={() => setConError(true)} />;
}