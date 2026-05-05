// src/app/page.js
"use client";
import { useState } from 'react';
import { analizarEscena } from '@/lib/academy-service';

export default function LightingLab() {
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(false);

  // Simulación de estado de luces (esto luego se conectará a sliders)
  const [luces, setLuces] = useState({
    key: { int: 0.8, temp: "5600K" },
    fill: { int: 0.2, temp: "3200K" }
  });

  const handleDiagnostico = async () => {
    setLoading(true);
    const data = await analizarEscena({
      student_id: "robe_01",
      scene: "Clave Baja - Misterio",
      lights: luces
    });
    setFeedback(data);
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-black text-gray-200 p-8 font-mono">
      <div className="max-w-4xl mx-auto border border-gray-800 p-6 bg-[#050505] shadow-2xl">
        <header className="mb-8 border-b border-red-900/50 pb-4">
          <h1 className="text-xl font-bold tracking-widest text-red-500 uppercase">Epic Dreams / Virtual Studio</h1>
          <p className="text-xs text-gray-500">Módulo de Dirección Algorítmica v1.0</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Panel Izquierdo: Control */}
          <div className="space-y-6">
            <h3 className="text-sm text-gray-400 border-l-2 border-red-500 pl-2">TELEMETRÍA DE LUCES</h3>
            <div className="bg-gray-900 p-4 rounded text-xs space-y-2">
              <p>KEY_LIGHT: {luces.key.int * 100}% | {luces.key.temp}</p>
              <p>FILL_LIGHT: {luces.fill.int * 100}% | {luces.fill.temp}</p>
            </div>
            <button 
              onClick={handleDiagnostico}
              disabled={loading}
              className="w-full bg-white text-black py-4 font-black hover:bg-red-600 hover:text-white transition-all disabled:opacity-50"
            >
              {loading ? ">>> PROCESANDO EN N8N..." : "SOLICITAR MENTORÍA IA"}
            </button>
          </div>

          {/* Panel Derecho: Feedback */}
          <div className="border-l border-gray-800 pl-8">
            <h3 className="text-sm text-gray-400 mb-4">CRÍTICA DEL MENTOR</h3>
            {feedback ? (
              <div className="space-y-4">
                <div className="text-5xl font-black text-white">{feedback.puntaje}<span className="text-sm text-gray-500">/10</span></div>
                <p className="text-sm leading-relaxed text-gray-300 italic">"{feedback.critica}"</p>
              </div>
            ) : (
              <div className="animate-pulse text-gray-700">Esperando envío de datos...</div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
