import { Zap, Eye, Cpu, Award, BatteryCharging, ShieldCheck } from 'lucide-react';

const SOLUTIONS = [
  {
    icon: <Zap className="w-5 h-5 text-yellow-400" />,
    tag: 'FOTOVOLTAICO',
    title: 'Energia Solar Distribuída',
    desc: 'Instalação completa de painéis premium monocristalinos com microinversores inteligentes para otimização modular de energia, mesmo em dias parcialmente nublados.',
    benefits: ['Garantia de 25 anos', 'Microinversores redundantes', 'Monitoramento via app'],
    color: 'bg-yellow-400/10 border-yellow-400/20 text-yellow-400',
  },
  {
    icon: <Eye className="w-5 h-5 text-yellow-300" />,
    tag: 'FOTOMETRIA',
    title: 'Projetos Luminotécnicos',
    desc: 'Estudos técnicos e artísticos de iluminação arquitetônica para realçar texturas residenciais ou comerciais, com controle de espectro cromático adaptativo.',
    benefits: ['Modelagem 3D prévia', 'LEDs de altíssimo IRC (>95)', 'Lentes reflexivas anti-ofuscamento'],
    color: 'bg-yellow-300/10 border-yellow-300/20 text-yellow-300',
  },
  {
    icon: <Cpu className="w-5 h-5 text-slate-300" />,
    tag: 'AUTOMAÇÃO',
    title: 'Sistemas IoT Inteligentes',
    desc: 'Hubs integrados para regulagem dinâmica de luminosidade (dimmerização automática baseada na radiação solar e presença), reduzindo desperdícios ativos.',
    benefits: ['Comando de voz & Geolocalização', 'Integração de centrais climáticas', 'Cenas automáticas circadianas'],
    color: 'bg-slate-800 border-slate-700/60 text-slate-300',
  },
  {
    icon: <BatteryCharging className="w-5 h-5 text-amber-500" />,
    tag: 'ARMAZENAMENTO',
    title: 'Baterias Inteligentes & Backup',
    desc: 'Inversores híbridos combinados com módulos de bateria de Lítio (LiFePO4) de alta ciclobiabilidade, protegendo seu lar de bleautes ou tarifação horária prejudicial.',
    benefits: ['Transição de rede em 10ms', 'Cargas críticas protegidas', 'Zero ruído operacional'],
    color: 'bg-amber-500/10 border-amber-500/20 text-amber-500',
  },
];

export default function Solutions() {
  return (
    <section id="solucoes" className="py-24 bg-[#0a0d14] text-white relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="max-w-xl">
            <span className="text-[10px] font-mono tracking-widest text-yellow-400 uppercase block mb-3 font-semibold">
              Engenharia Integrada
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Soluções Modulares Solares e de Luminosidade
            </h2>
          </div>
          <p className="text-slate-400 max-w-sm text-sm leading-relaxed">
            Nossos engenheiros desenham projetos sob medida para mesclar geração solar resiliente e iluminação eficiente, acelerando o retorno do seu capital de investimento.
          </p>
        </div>

        {/* Bento/Card Grid - matching Sleek dark-box border look */}
        <div className="grid md:grid-cols-2 gap-8">
          {SOLUTIONS.map((sol) => (
            <div
              key={sol.title}
              className="group bg-[#0e121b] border border-slate-800/80 rounded-3xl p-8 hover:border-slate-700 hover:shadow-xl transition-all duration-300 relative overflow-hidden flex flex-col justify-between"
            >
              {/* Card Corner Ambient Flare */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/5 to-transparent rounded-tr-3xl group-hover:scale-150 transition-transform duration-500" />
              
              <div>
                <div className="flex items-center justify-between mb-6">
                  {/* Icon wrap */}
                  <div className={`p-3 rounded-2xl border ${sol.color} flex items-center justify-center`}>
                    {sol.icon}
                  </div>
                  <span className="text-[10px] font-mono font-bold tracking-widest text-[#94a3b8] bg-[#1e293b]/50 border border-slate-800 py-1 px-3 rounded-full">
                    {sol.tag}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">
                  {sol.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {sol.desc}
                </p>
              </div>

              {/* Bullet checklist */}
              <div className="border-t border-slate-800/40 pt-6 mt-4">
                <ul className="grid sm:grid-cols-1 gap-2">
                  {sol.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-2 text-xs text-slate-300">
                      <ShieldCheck className="w-4 h-4 text-yellow-400 shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* High-end decorative horizontal banner in Sleek theme */}
        <div className="mt-16 bg-[#0e121b] border border-slate-800/80 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex gap-4 items-center">
            <div className="h-12 w-12 rounded-full bg-yellow-400/10 flex items-center justify-center shrink-0 border border-yellow-400/20 text-yellow-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-base text-white">Selo de Classificação Climática A+</h4>
              <p className="text-xs text-slate-400">Garantimos a máxima eficiência certificada pelo INMETRO para todos os componentes fotovoltaicos instalados.</p>
            </div>
          </div>
          <a
            href="#contato"
            className="w-full md:w-auto px-6 py-3.5 border border-slate-700 bg-transparent text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black hover:border-white transition-all shrink-0 cursor-pointer text-center"
          >
            Nossa Certificação
          </a>
        </div>
      </div>
    </section>
  );
}
