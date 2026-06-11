import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Sunset, Moon, Leaf, Sliders, RefreshCw, Zap, Lightbulb } from 'lucide-react';
import { RoomType, SimulatorState } from '../types';

const ROOM_PRESETS: Record<RoomType, { name: string; desc: string; icon: string }> = {
  living: {
    name: 'Sala de Estar',
    desc: 'Espaço de relaxamento familiar e conforto',
    icon: '🛋️',
  },
  office: {
    name: 'Escritório Integrado',
    desc: 'Iluminação focada para produtividade e bem-estar',
    icon: '💻',
  },
  facade: {
    name: 'Fachada Arquitetônica',
    desc: 'Valorização de linhas de design no anoitecer',
    icon: '🏡',
  },
  garden: {
    name: 'Jardim & Caminhos',
    desc: 'Segurança e atmosfera de forma sustentável',
    icon: '🌳',
  },
};

export default function Simulator() {
  const [state, setState] = useState<SimulatorState>({
    room: 'living',
    temperature: 3000,
    intensity: 80,
    ecoMode: false,
    duskMode: true,
  });

  // Interpolates between Warm Golden (2700K), Neutral White (4500K) and Daylight Blue (6500K)
  const getTemperatureColor = (k: number) => {
    if (k < 4500) {
      // 2700K -> 4500K: amber to neutral
      const ratio = (k - 2700) / (4500 - 2700);
      const r = Math.round(251 - (251 - 250) * ratio);
      const g = Math.round(146 + (250 - 146) * ratio);
      const b = Math.round(60 + (240 - 60) * ratio);
      return `rgb(${r}, ${g}, ${b})`;
    } else {
      // 4500K -> 6500K: neutral to pale blue
      const ratio = (k - 4500) / (6500 - 4500);
      const r = Math.round(250 - (250 - 219) * ratio);
      const g = Math.round(250 - (250 - 234) * ratio);
      const b = Math.round(240 + (254 - 240) * ratio);
      return `rgb(${r}, ${g}, ${b})`;
    }
  };

  const selectedColor = getTemperatureColor(state.temperature);
  const actualIntensity = state.ecoMode ? Math.min(state.intensity, 40) : state.intensity;

  // Simulate automated schedule recommendation
  const getRecommendation = () => {
    if (state.ecoMode) return 'Modo Eco Ativo: Consumo reduzido em 60% utilizando eficiência inteligente.';
    if (state.temperature < 3200) {
      return 'Temperatura de 2700K a 3000K estimula a produção de melatonina. Ideal para relaxamento noturno.';
    }
    if (state.temperature > 5000) {
      return 'Foco total: 5000K a 6500K inibe a fadiga visual e maximiza o foco laboral diurno.';
    }
    return 'Luz neutra ideal para transições e reprodução fiel de cores ambientais.';
  };

  return (
    <section id="simulador" className="py-24 bg-[#05070a] text-white relative overflow-hidden">
      {/* Background ambient glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-400/10 border border-yellow-400/20 rounded-full text-xs font-bold uppercase tracking-widest text-yellow-400 mb-4 backdrop-blur-md font-mono">
            <Sliders className="w-4 h-4" />
            <span>Laboratório de Ambiência</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight mb-4">
            Simule seu Espaço de Luz Inteligente
          </h2>
          <p className="text-slate-400">
            A iluminação moderna se adapta ao ritmo do sol e às suas atividades. Escolha um cenário e ajuste as variáveis para vivenciar o conforto em tempo real.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Controls - 5 columns */}
          <div className="lg:col-span-5 bg-[#0e121b] border border-slate-800/80 rounded-2xl p-6 md:p-8 backdrop-blur-lg flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2 border-b border-slate-800/40 pb-4">
                <Lightbulb className="w-5 h-5 text-yellow-400" />
                Painel de Controle Luminoso
              </h3>

              {/* Selector */}
              <div className="mb-8">
                <label className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block mb-3 font-semibold">
                  1. Cenário Habitacional
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {(Object.keys(ROOM_PRESETS) as RoomType[]).map((rKey) => {
                    const active = state.room === rKey;
                    return (
                      <button
                        key={rKey}
                        onClick={() => setState((prev) => ({ ...prev, room: rKey }))}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'bg-yellow-400/10 border-yellow-400 text-white shadow-lg shadow-yellow-400/5'
                            : 'bg-[#05070a]/40 border-slate-800/80 hover:border-slate-700 text-slate-400'
                        }`}
                      >
                        <div className="text-2xl mb-1">{ROOM_PRESETS[rKey].icon}</div>
                        <div className="font-bold text-xs uppercase tracking-wider">{ROOM_PRESETS[rKey].name}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Intensity Slider */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase font-semibold">
                    2. Fluxo Luminoso (Intensidade)
                  </span>
                  <span className="text-sm font-bold text-yellow-400">
                    {actualIntensity}%
                  </span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="100"
                  value={state.intensity}
                  disabled={state.ecoMode}
                  onChange={(e) =>
                    setState((prev) => ({ ...prev, intensity: Number(e.target.value) }))
                  }
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-yellow-400 disabled:opacity-50"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1 font-mono">
                  <span>Mínimo (Penumbra)</span>
                  {state.ecoMode && <span className="text-yellow-400">Poupado por Modo Eco</span>}
                  <span>Máximo (Forte)</span>
                </div>
              </div>

              {/* Temperature Slider */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase font-semibold">
                    3. Temperatura da Luz (Kelvin)
                  </span>
                  <span className="text-sm font-bold text-yellow-300 font-mono">
                    {state.temperature}K
                  </span>
                </div>
                <div className="relative">
                  <input
                    type="range"
                    min="2700"
                    max="6500"
                    step="100"
                    value={state.temperature}
                    onChange={(e) =>
                      setState((prev) => ({ ...prev, temperature: Number(e.target.value) }))
                    }
                    className="w-full h-1.5 bg-gradient-to-r from-yellow-500 via-stone-200 to-sky-300 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div className="flex justify-between text-[11px] text-slate-500 mt-1 font-mono">
                  <span className="text-yellow-500">2700K (Quente)</span>
                  <span className="text-sky-300">6500K (Fria)</span>
                </div>
              </div>

              {/* Extras */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                <button
                  type="button"
                  onClick={() => setState((prev) => ({ ...prev, ecoMode: !prev.ecoMode }))}
                  className={`flex items-center gap-2 justify-center py-2.5 px-4 rounded-xl border text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    state.ecoMode
                      ? 'bg-yellow-400/10 border-yellow-400 text-yellow-400 shadow-md shadow-yellow-400/5'
                      : 'bg-[#05070a]/40 border-slate-800/80 hover:border-slate-700 text-slate-400'
                  }`}
                >
                  <Leaf className="w-4 h-4" />
                  <span>Modo Eco</span>
                </button>

                <button
                  type="button"
                  onClick={() => setState((prev) => ({ ...prev, duskMode: !prev.duskMode }))}
                  className={`flex items-center gap-2 justify-center py-2.5 px-4 rounded-xl border text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    state.duskMode
                      ? 'bg-yellow-400/10 border-yellow-400 text-yellow-400 shadow-md shadow-yellow-400/5'
                      : 'bg-[#05070a]/40 border-slate-800/80 hover:border-slate-700 text-slate-400'
                  }`}
                >
                  {state.duskMode ? <Sunset className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                  <span>{state.duskMode ? 'Crepúsculo' : 'Pleno Sol'}</span>
                </button>
              </div>
            </div>

            {/* AI Recommendation Badge - matching Sleek colors */}
            <div className="mt-8 p-4 bg-[#05070a]/80 border border-slate-800/80 rounded-xl flex gap-3 items-start animate-pulse">
              <div className="h-8 w-8 rounded-full bg-yellow-400/10 flex items-center justify-center shrink-0 border border-yellow-400/20">
                <Zap className="w-4 h-4 text-yellow-400" />
              </div>
              <div className="text-xs text-slate-400 leading-relaxed font-sans">
                <span className="font-bold text-white block mb-0.5">Automação Inteligente:</span>
                {getRecommendation()}
              </div>
            </div>
          </div>

          {/* Render Area - 7 columns */}
          <div className="lg:col-span-7 bg-[#080b11] border border-slate-800 rounded-3xl overflow-hidden relative flex flex-col justify-between min-h-[460px] shadow-2xl">
            {/* Ambient Dusk overlay background */}
            <div
              className="absolute inset-0 transition-all duration-700 pointer-events-none"
              style={{
                background: state.duskMode
                  ? 'radial-gradient(circle at top, #080b11 30%, #030508 100%)'
                  : 'radial-gradient(circle at top, #0a0d14 0%, #05070a 100%)',
              }}
            />

            {/* Glowing Light Layer generated by sliders */}
            <div
              className="absolute inset-0 transition-all duration-500 mix-blend-screen pointer-events-none opacity-80"
              style={{
                background: `radial-gradient(circle at 50% 45%, ${selectedColor} 0%, rgba(3,7,18,0) 75%)`,
                opacity: `${actualIntensity / 110}`,
              }}
            />

            {/* Additional Decorative Light cones representing smart fixture architecture */}
            <div
              className="absolute top-0 inset-x-0 h-48 pointer-events-none mix-blend-color-dodge transition-all duration-500"
              style={{
                background: `linear-gradient(180deg, ${selectedColor} 0%, rgba(0,0,0,0) 100%)`,
                opacity: `${actualIntensity / 150 + 0.1}`,
              }}
            />

            {/* Header tags */}
            <div className="relative z-10 px-6 py-4 border-b border-slate-800/80 bg-[#05070a]/60 backdrop-blur-md flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <span className="text-xs font-mono text-slate-400">
                  {ROOM_PRESETS[state.room].name} – Simulação Ativa
                </span>
              </div>
              <span className="text-[10px] bg-yellow-400/10 border border-yellow-400/20 backdrop-blur-md rounded-md px-2 py-1 font-mono tracking-wider text-yellow-400 font-bold">
                LÚMENS EFFICIENCY: A+
              </span>
            </div>

            {/* Dynamic Vector Ambient Graphics */}
            <div className="relative z-10 flex-grow flex items-center justify-center p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={state.room}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="w-full max-w-md h-64 relative flex items-center justify-center"
                >
                  {/* Living Room Render SVG */}
                  {state.room === 'living' && (
                    <svg className="w-full h-full text-slate-600/80 filter drop-shadow-xl" viewBox="0 0 400 240" fill="none">
                      {/* Sofa */}
                      <path d="M100 170 C100 150, 300 150, 300 170 L300 200 L100 200 Z" fill="currentColor" className="text-slate-700" />
                      <rect x="75" y="160" width="25" height="40" rx="4" fill="currentColor" className="text-slate-700" />
                      <rect x="300" y="160" width="25" height="40" rx="4" fill="currentColor" className="text-slate-700" />
                      {/* Coffee Table */}
                      <rect x="140" y="200" width="120" height="12" rx="3" fill="currentColor" className="text-slate-600" />
                      <line x1="160" y1="212" x2="160" y2="225" stroke="currentColor" strokeWidth="4" />
                      <line x1="240" y1="212" x2="240" y2="225" stroke="currentColor" strokeWidth="4" />
                      {/* Floor Lamp (Source) */}
                      <line x1="335" y1="110" x2="335" y2="215" stroke="#475569" strokeWidth="3" />
                      <path d="M315 110 L355 110 L345 80 L325 80 Z" fill="#94a3b8" />
                      {/* Lamp Glow Arc */}
                      <circle cx="335" cy="80" r="16" fill={selectedColor} style={{ opacity: actualIntensity / 100 }} className="blur-sm" />
                      {/* Back Wall Frame */}
                      <rect x="150" y="55" width="100" height="70" rx="2" stroke="currentColor" strokeWidth="2" />
                      <path d="M160 110 Q200 80, 240 110" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  )}

                  {/* Office Render SVG */}
                  {state.room === 'office' && (
                    <svg className="w-full h-full text-slate-600/80 filter drop-shadow-xl" viewBox="0 0 400 240" fill="none">
                      {/* Minimalist desk */}
                      <rect x="80" y="170" width="240" height="8" rx="2" fill="currentColor" className="text-slate-600" />
                      <line x1="100" y1="178" x2="100" y2="225" stroke="currentColor" strokeWidth="4" />
                      <line x1="300" y1="178" x2="300" y2="225" stroke="currentColor" strokeWidth="4" />
                      {/* Monitor on stand */}
                      <rect x="140" y="100" width="120" height="65" rx="3" fill="#1e293b" stroke="currentColor" strokeWidth="2" />
                      <rect x="185" y="165" width="30" height="5" fill="currentColor" />
                      {/* Keyboard and mouse */}
                      <rect x="160" y="172" width="50" height="3" rx="1" fill="currentColor" />
                      <circle cx="230" cy="173" r="2" fill="currentColor" />
                      {/* Modern chair body */}
                      <path d="M180 230 L195 185 L180 180" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                      {/* Overhead Task Lamp */}
                      <path d="M80 170 Q40 120, 120 70" stroke="#475569" strokeWidth="3" fill="none" />
                      <path d="M110 65 L130 75 L120 85 Z" fill="#94a3b8" />
                      {/* Area illumination filter */}
                      <circle cx="120" cy="75" r="14" fill={selectedColor} style={{ opacity: actualIntensity / 100 }} className="blur-sm" />
                    </svg>
                  )}

                  {/* Facade Render SVG */}
                  {state.room === 'facade' && (
                    <svg className="w-full h-full text-slate-600/80 filter drop-shadow-xl" viewBox="0 0 400 240" fill="none">
                      {/* Modern villa blocks */}
                      <rect x="60" y="110" width="180" height="100" fill="currentColor" className="text-slate-800" />
                      <rect x="200" y="50" width="140" height="110" fill="currentColor" className="text-slate-700" />
                      {/* Flat Roof overhang for modern lights */}
                      <rect x="50" y="105" width="200" height="6" fill="#475569" />
                      <rect x="190" y="45" width="160" height="6" fill="#334155" />
                      {/* Windows with internal dynamic ambient glow */}
                      <rect x="220" y="70" width="40" height="60" fill={selectedColor} style={{ opacity: actualIntensity / 250 + 0.1 }} />
                      <rect x="280" y="70" width="45" height="15" fill={selectedColor} style={{ opacity: actualIntensity / 250 + 0.1 }} />
                      <rect x="90" y="130" width="60" height="60" fill={selectedColor} style={{ opacity: actualIntensity / 180 + 0.05 }} />
                      {/* Sconces cast light down/up patterns */}
                      <polygon points="120,130 100,165 140,165" fill={selectedColor} style={{ opacity: actualIntensity / 120 }} className="mix-blend-screen" />
                    </svg>
                  )}

                  {/* Garden Render SVG */}
                  {state.room === 'garden' && (
                    <svg className="w-full h-full text-slate-600/80 filter drop-shadow-xl" viewBox="0 0 400 240" fill="none">
                      {/* Ground curve */}
                      <path d="M0 210 Q200 190, 400 210 L400 240 L0 240 Z" fill="currentColor" className="text-slate-800" />
                      {/* Tree Minimalist silhouette */}
                      <path d="M80 140 L80 200" stroke="currentColor" strokeWidth="6" className="text-slate-700" />
                      <circle cx="80" cy="115" r="35" fill="currentColor" className="text-slate-700" />
                      <circle cx="110" cy="125" r="25" fill="currentColor" className="text-slate-800" />
                      {/* Patio spotlight pointing at tree */}
                      <path d="M140 195 L150 202 L145 206 L135 198 Z" fill="#94a3b8" />
                      {/* Soft spot upward angle to the left onto the tree canopy */}
                      <polygon points="144,198 40,110 110,95" fill={selectedColor} style={{ opacity: actualIntensity / 130 }} className="mix-blend-screen" />
                      {/* Path stepping stones */}
                      <ellipse cx="230" cy="208" rx="20" ry="4" fill="currentColor" className="text-slate-700" />
                      <ellipse cx="280" cy="214" rx="25" ry="5" fill="currentColor" className="text-slate-700" />
                      <ellipse cx="335" cy="218" rx="22" ry="4" fill="currentColor" className="text-slate-700" />
                      {/* Pathway modern bollard light (Solar) */}
                      <rect x="250" y="175" width="6" height="30" fill="#475569" />
                      <circle cx="253" cy="173" r="5" fill={selectedColor} style={{ opacity: actualIntensity / 100 }} />
                    </svg>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Stats list footer inside mock */}
            <div className="relative z-10 p-6 border-t border-slate-850 bg-[#05070a]/80 backdrop-blur-md grid grid-cols-3 gap-2 text-center text-xs">
              <div>
                <span className="block text-[10px] text-slate-500 font-mono">CONSUMO REAL-TIME</span>
                <span className={`font-mono font-bold ${state.ecoMode ? 'text-yellow-400' : 'text-white'}`}>
                  {state.ecoMode ? '14W/h (Mínimo)' : `${Math.round(state.intensity * 0.45 + 5)}W/h`}
                </span>
              </div>
              <div className="border-x border-slate-850">
                <span className="block text-[10px] text-slate-500 font-mono">TONALIDADE DA LUZ</span>
                <span className="font-mono text-yellow-300 font-bold">
                  {state.temperature === 2700
                    ? 'Âmbar Super Quente'
                    : state.temperature < 4000
                    ? 'Branco Quente'
                    : state.temperature < 5000
                    ? 'Branco Neutro'
                    : 'Branco Frio / Ativo'}
                </span>
              </div>
              <div>
                <span className="block text-[10px] text-slate-500 font-mono">ÍNDICE DE FOCO</span>
                <span className="font-mono text-slate-300 font-bold">
                  {state.temperature > 5000 ? 'ALTO (Foco)' : state.temperature < 3200 ? 'BAIXO (Relax)' : 'Balanceado'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
