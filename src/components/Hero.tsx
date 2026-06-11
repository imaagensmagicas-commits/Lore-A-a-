import { motion } from 'motion/react';
import { ArrowRight, Lightbulb, Zap, Shield, Sun } from 'lucide-react';
// @ts-ignore
import heroImg from '../assets/images/hero_lighting_energy_1781216036487.jpg';

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#05070a] text-slate-100 pt-32 pb-24 overflow-hidden flex items-center">
      {/* Background radial glowing gradients - Exactly from Sleek design */}
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] bg-yellow-400/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Decorative vertical gridlines from Sleek design */}
      <div className="absolute inset-y-0 left-12 w-px bg-white/5 hidden xl:block" />
      <div className="absolute inset-y-0 right-12 w-px bg-white/5 hidden xl:block" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Text Content - 7 Columns for generous typographic width */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Dynamic Sleek badge */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-400/10 border border-yellow-400/20 rounded-full w-fit mb-6"
            >
              <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-yellow-400 uppercase tracking-widest font-mono">
                Liderança em Eficiência Energética
              </span>
            </motion.div>

            {/* Headline matching high-end Sleek design */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-[72px] font-bold leading-[0.95] tracking-tight mb-6"
            >
              A Revolução da<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-white to-slate-400">
                Luz e Energia.
              </span>
            </motion.h1>

            {/* Paragraph Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-400 text-lg leading-relaxed mb-8 max-w-xl"
            >
              Reduza custos em até 95% combinando engenharia fotovoltaica premium e soluções de iluminação inteligente LED de alto IRC. Tecnologia limpa para o futuro do seu lar.
            </motion.p>

            {/* CTA action group - matching Sleek buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <a
                href="#calculadora"
                className="px-8 py-4.5 bg-yellow-400 hover:bg-yellow-300 text-black font-extrabold rounded-xl text-xs uppercase tracking-widest flex items-center justify-center gap-2 group transition-all shadow-lg shadow-yellow-400/15 cursor-pointer"
              >
                Solicitar Orçamento
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-black" />
              </a>

              <a
                href="#simulador"
                className="px-8 py-4.5 bg-slate-800/50 hover:bg-slate-800/80 text-white font-bold rounded-xl text-xs uppercase tracking-widest border border-slate-700 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                Testar Simulador
              </a>
            </motion.div>

            {/* Sleek Metadata Info Footer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-900"
            >
              <div>
                <span className="block text-[10px] text-slate-500 uppercase tracking-widest mb-1 font-mono">REDUÇÃO CONTA</span>
                <span className="text-xl font-bold text-white tracking-tight">Até 95%</span>
              </div>
              <div className="border-l border-slate-900 pl-4">
                <span className="block text-[10px] text-slate-500 uppercase tracking-widest mb-1 font-mono">RETORNO INVEST.</span>
                <span className="text-xl font-bold text-white tracking-tight">~18 Meses</span>
              </div>
              <div className="border-l border-slate-900 pl-4">
                <span className="block text-[10px] text-slate-500 uppercase tracking-widest mb-1 font-mono">GARANTIA PAINEL</span>
                <span className="text-xl font-bold text-yellow-400 tracking-tight">25 Anos</span>
              </div>
            </motion.div>
          </div>

          {/* Premium Image Block - 5 Columns */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Outer golden/sleek frame layout */}
            <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400/20 to-blue-600/20 rounded-3xl blur-md opacity-50" />
            
            <div className="relative bg-[#080b11] border border-slate-800 rounded-3xl overflow-hidden p-2.5 shadow-2xl">
              <img
                src={heroImg}
                alt="Arquitetura Moderna com Painéis Solares e Iluminação Linear LED"
                className="w-full h-auto object-cover rounded-2xl aspect-[16/9] lg:aspect-[4/3] hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />

              {/* Float overlays badges */}
              <div className="absolute bottom-6 left-6 right-6 bg-[#05070a]/90 border border-slate-800 rounded-2xl p-4 backdrop-blur-md flex justify-between items-center text-xs">
                <div className="flex gap-3 items-center">
                  <div className="p-2 bg-yellow-400/10 text-yellow-400 rounded-lg border border-yellow-400/20">
                    <Lightbulb className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-white block text-xs">Tecnologia SmartLED</span>
                    <span className="text-slate-500 text-[9px] font-mono tracking-wider uppercase">Automação Inteligente</span>
                  </div>
                </div>
                <div className="flex gap-1.5 items-center text-yellow-400 bg-yellow-400/10 border border-yellow-400/20 rounded-full px-3 py-1 font-semibold text-[10px] font-mono tracking-wider uppercase">
                  <Shield className="w-3.5 h-3.5" />
                  <span>Sustentável</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
