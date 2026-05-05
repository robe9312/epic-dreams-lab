// src/lib/academy-service.js
export const analizarEscena = async (datosLuces) => {
  try {
    const response = await fetch(process.env.NEXT_PUBLIC_N8N_WEBHOOK, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datosLuces),
    });

    if (!response.ok) throw new Error('Estudio saturado');
    return await response.json();
  } catch (error) {
    console.error("Error en conexión:", error);
    return { critica: "El mentor está fuera del set. Revisa la conexión.", puntaje: 0 };
  }
};
