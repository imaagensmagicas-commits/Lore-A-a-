import { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, Settings, HelpCircle, Leaf, HelpCircle as InfoIcon, CheckCircle } from 'lucide-react';
import { CalculatorState } from '../types';

export default function SolarCalculator() {
  const [state, setState] = useState<CalculatorState>({
    monthlyBill: 450,
    sunlightHours: 5.2,
    roofArea: 40,
    lightingUpgrade: true,
  });

  const KWH_COST = 0.92; // Average cost in R$ per kWh in Brazil

  // Current consumption in kWh based on bill
  const currentKwh = state.monthlyBill / KWH_COST;

  // Let's calculate savings
  // 1. LED and automation upgrade saves up to 75% on lighting, which is ~18% of typical bills.
  const lightingSavingPct = state.lightingUpgrade ? 0.15 : 0;
  
  // 2. Solar system capacity based on roof area.
  // Standard solar peak power is ~1 kWp per 6 square meters.
  const panelKwpCapacity = Math.min(state.roofArea / 6, (currentKwh / (state.sunlightHours * 30 * 0.83)));
  
  // Monthly solar generation (kWh) = kWp * peak hours * 30 * efficiency(0.83)
  const solarGenerationKwh = panelKwpCapacity * state.sunlightHours * 30 * 0.83;
  
  // Financial reduction from Solar (covers up to 95% of current bill after lighting saving)
  const maximumSolarPotential = (state.monthlyBill * (1 - lightingSavingPct)) * 0.95;
  const actualSolarSaving = Math.min(solarGenerationKwh * KWH_COST, maximumSolarPotential);

  // Total Savings combined
  const totalMonthlySaving = (state.monthlyBill * lightingSavingPct) + actualSolarSaving;
  const newMonthlyBill = Math.max(state.monthlyBill - totalMonthlySaving, 45); // taxes & basic connection fee

  // Annual projection
  const annualSaving = totalMonthlySaving * 12;

  // Investment cost estimation (approx R$ 4200 per kWp install + optional smart LED hub estimation)
  const systemCost = (panelKwpCapacity * 4100) + (state.lightingUpgrade ? 1800 : 0);
  const paybackYears = systemCost / (annualSaving || 1);

  // Environmental Impact
  // 1 kWh generated via solar prevents ~0.09 kg CO2
  const co2AvoidedKg = (solarGenerationKwh + (state.lightingUpgrade ? (currentKwh * 0.15) : 0)) * 0.09 * 12;
  const treesPlantedEquivalent = Math.round(co2AvoidedKg * 0.015);

  return (
    <section id="calculadora" className="py-24 bg-[#0a0d14] text-slate-100 relative overflow-hidden">
      {/* Background soft geometric patterns */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-yellow-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-400/10 border border-yellow-400/20 rounded-full text-xs font-bold uppercase tracking-widest text-yellow-400 mb-4 shadow-sm font-mono">
            <Calculator className="w-4 h-4" />
            <span>Ferramenta de Estudo Técnico</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-white mb-4">
            Calcule sua Economia Energética
          </h2>
          <p className="text-slate-400">
            Dimensionador prévio para sistemas fotovoltaicos integrados à automação de iluminação sustentável. Insira seus dados médios e conheça o potencial de redução imediata.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch font-sans">
          {/* Inputs Section - 5 Columns */}
          <div className="lg:col-span-5 bg-[#0e121b] border border-slate-800/80 shadow-xl rounded-2xl p-6 md:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-white border-b border-slate-800/40 pb-3">
                <Settings className="w-4 h-4 text-slate-500" />
                Dados Básicos da Instalação
              </h3>

              {/* Input 1: Monthly Bill */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Conta de Luz Mensal</span>
                  <span className="text-sm font-bold text-yellow-400 font-mono">
                    R$ {state.monthlyBill.toLocaleString('pt-BR')}
                  </span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="3000"
                  step="50"
                  value={state.monthlyBill}
                  onChange={(e) =>
                    setState((prev) => ({ ...prev, monthlyBill: Number(e.target.value) }))
                  }
                  className="w-full h-1.5 bg-[#05070a] rounded-lg appearance-none cursor-pointer accent-yellow-400"
                />
                <div className="flex justify-between text-[10px] text-slate-550 mt-1 font-mono">
                  <span>R$ 100</span>
                  <span>R$ 1.500</span>
                  <span>R$ 3.000+</span>
                </div>
              </div>

              {/* Input 2: Solar Roof space */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Área de Telhado Disponível</span>
                  <span className="text-sm font-bold text-yellow-450 font-mono">
                    {state.roofArea} m²
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="200"
                  step="5"
                  value={state.roofArea}
                  onChange={(e) => setState((prev) => ({ ...prev, roofArea: Number(e.target.value) }))}
                  className="w-full h-1.5 bg-[#05070a] rounded-lg appearance-none cursor-pointer accent-yellow-400"
                />
                <div className="flex justify-between text-[10px] text-slate-550 mt-1 font-mono">
                  <span>10 m²</span>
                  <span>100 m²</span>
                  <span>200 m²</span>
                </div>
              </div>

              {/* Input 3: Sun hours */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    Radiação Solar Diária
                    <span className="group relative cursor-pointer">
                      <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block w-48 bg-slate-900 text-white text-[10px] p-2 rounded shadow-lg leading-tight z-20 border border-slate-800">
                        Média nacional varia de 4.2h no sul a 6.0h no nordeste brasileiro.
                      </span>
                    </span>
                  </span>
                  <span className="text-sm font-bold text-yellow-300 font-mono">
                    {state.sunlightHours}h / dia
                  </span>
                </div>
                <input
                  type="range"
                  min="3.0"
                  max="7.0"
                  step="0.1"
                  value={state.sunlightHours}
                  onChange={(e) =>
                    setState((prev) => ({ ...prev, sunlightHours: Number(e.target.value) }))
                  }
                  className="w-full h-1.5 bg-[#05070a] rounded-lg appearance-none cursor-pointer accent-yellow-400"
                />
                <div className="flex justify-between text-[10px] text-slate-550 mt-1 font-mono">
                  <span>3.0h (Baixo)</span>
                  <span>5.0h (Média)</span>
                  <span>7.0h (Alto)</span>
                </div>
              </div>

              {/* Toggle Input: Smart Lighting Upgrade */}
              <div className="mt-8 p-4 bg-[#05070a]/40 border border-slate-850 rounded-xl flex items-center justify-between cursor-pointer" onClick={() => setState((prev) => ({ ...prev, lightingUpgrade: !prev.lightingUpgrade }))}>
                <div className="flex gap-3 items-center">
                  <input
                    type="checkbox"
                    checked={state.lightingUpgrade}
                    onChange={() => {}} // handled by div click
                    className="h-4.5 w-4.5 rounded text-yellow-400 border-slate-800 bg-[#05070a] focus:ring-yellow-400 cursor-pointer"
                  />
                  <div>
                    <span className="text-xs font-bold text-slate-200 block uppercase tracking-wider">Adicionar Iluminação Smart LED</span>
                    <span className="text-[11px] text-[#64748b] block mt-0.5">Reduz custos extras e otimiza conforto visual</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-800/40 text-[11px] text-slate-500 flex items-start gap-2 leading-relaxed font-mono">
              <InfoIcon className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
              <span>
                Cálculos simulam tarifas de ICMS e TUSD médias baseadas no Grupo B (residencial e comercial básico). Os retornos podem variar de acordo com sua concessionária local de distribuição.
              </span>
            </div>
          </div>

          {/* Results dashboard - 7 Columns */}
          <div className="lg:col-span-7 grid gap-6">
            <div className="bg-[#0e121b] border border-slate-800/80 text-white rounded-2xl p-6 md:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
              {/* Pattern inside dark card */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/5 rounded-full blur-3xl pointer-events-none" />

              <div>
                <span className="text-[10px] font-mono tracking-widest text-[#94a3b8] uppercase block mb-1">
                  Retorno de Economia Previsto
                </span>
                <h3 className="text-xl font-bold mb-6 text-white border-b border-slate-800/30 pb-3">Análise de Redução Estimada</h3>

                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  {/* Monthly card saving */}
                  <div className="bg-[#05070a]/60 border border-slate-850 rounded-xl p-4">
                    <span className="block text-[10px] text-slate-500 font-mono mb-1 uppercase tracking-wider">ECONOMIA MENSAL ESTIMADA</span>
                    <span className="text-2xl font-extrabold text-yellow-450 font-sans">
                      R$ {totalMonthlySaving.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <span className="block text-[11px] text-slate-400 mt-1">
                      Nova conta: R$ {newMonthlyBill.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>

                  {/* Annual card saving */}
                  <div className="bg-[#05070a]/60 border border-slate-850 rounded-xl p-4">
                    <span className="block text-[10px] text-slate-500 font-mono mb-1 uppercase tracking-wider">ECONOMIA ANUAL</span>
                    <span className="text-2xl font-extrabold text-white font-sans">
                      R$ {annualSaving.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <span className="block text-[11px] text-yellow-400 flex items-center gap-1 mt-1 font-mono">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
                      Economia com reajustes do setor
                    </span>
                  </div>
                </div>

                {/* Return rates / ROI layout */}
                <div className="bg-[#05070a] border border-slate-800/80 rounded-xl p-6 mb-6">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div>
                      <span className="text-[9px] text-slate-500 font-mono block uppercase">AMORTIZAÇÃO (ROI)</span>
                      <span className="text-base font-bold text-yellow-400 font-mono">
                        ~{paybackYears.toFixed(1)} anos
                      </span>
                    </div>
                    <div className="border-l border-slate-850 pl-3">
                      <span className="text-[9px] text-slate-500 font-mono block uppercase">POTÊNCIA</span>
                      <span className="text-sm font-bold text-slate-300 font-mono">
                        {panelKwpCapacity.toFixed(2)} kWp
                      </span>
                    </div>
                    <div className="border-l border-slate-850 pl-3">
                      <span className="text-[9px] text-slate-500 font-mono block uppercase">MENSAL PRODUZIDO</span>
                      <span className="text-sm font-bold text-slate-300 font-mono">
                        {Math.round(solarGenerationKwh)} kWh
                      </span>
                    </div>
                    <div className="border-l border-slate-850 pl-3">
                      <span className="text-[9px] text-slate-500 font-mono block uppercase">VALOR INSTALAÇÃO</span>
                      <span className="text-sm font-bold text-[#94a3b8] font-mono">
                        R$ {Math.round(systemCost).toLocaleString('pt-BR')}
                      </span>
                    </div>
                  </div>

                  {/* Payback Visual bar */}
                  <div className="mt-5 pt-4 border-t border-slate-800">
                    <div className="flex justify-between items-center mb-1 text-[11px] text-slate-400 font-mono">
                      <span>Período de Retorno (Payback Econômico)</span>
                      <span>Vida Útil Recomendada: <b className="text-white">25 anos</b></span>
                    </div>
                    <div className="w-full bg-[#05070a] rounded-full h-1 border border-slate-850 overflow-hidden">
                      <div
                        className="bg-yellow-400 h-full rounded-full transition-all duration-500"
                        style={{ width: `${Math.min((paybackYears / 10) * 100, 100)}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[9px] text-slate-600 font-mono mt-1">
                      <span>0 anos</span>
                      <span>Payback Estimado: {paybackYears.toFixed(1)} anos</span>
                      <span>25 anos (Vida Útil)</span>
                    </div>
                  </div>
                </div>

                {/* Eco Impact Stats */}
                <div className="bg-[#14532d]/10 border border-[#166534]/30 rounded-xl p-4 flex gap-4 items-center">
                  <div className="p-3 bg-yellow-400/10 rounded-lg text-yellow-400 border border-yellow-400/20 shrink-0">
                    <Leaf className="w-5 h-5 flex items-center justify-center" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-yellow-400 font-semibold block uppercase tracking-wider">Compensação Ambiental</span>
                    <h4 className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                      Sua transição evita a emissão de <b className="text-white">{(co2AvoidedKg / 1000).toFixed(2)} toneladas</b> de CO2/ano, o equivalente ao plantio real de <b className="text-yellow-400">{treesPlantedEquivalent} árvores nativas</b> ao ano.
                    </h4>
                  </div>
                </div>
              </div>

              {/* Call to action inside outcomes matching Sleek buttons */}
              <div className="mt-8 flex flex-col sm:flex-row gap-4 items-center justify-between bg-[#05070a]/60 border border-slate-850 p-4 rounded-xl">
                <div className="text-center sm:text-left">
                  <span className="text-[10px] text-slate-500 font-mono block">GOSTOU DA ESTIMATIVA?</span>
                  <span className="text-xs text-white">Solicite um estudo técnico completo sem compromisso.</span>
                </div>
                <a
                  href="#contato"
                  className="w-full sm:w-auto px-6 py-2.5 bg-yellow-400 hover:bg-yellow-300 text-black font-extrabold rounded-lg text-xs uppercase tracking-widest text-center transition-all cursor-pointer"
                >
                  Estudo Detalhado
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
