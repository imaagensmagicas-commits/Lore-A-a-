import { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Zap, Github, Instagram, Linkedin, ShieldAlert } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: 'Como funciona a compensação de energia solar fotovoltaica?',
    answer: 'A energia produzida pelos seus painéis solares durante o dia alimenta sua casa diretamente. O excedente produzido é injetado automaticamente na rede elétrica de sua distribuidora local (como Enel, Light, Copel, etc), gerando créditos energéticos compensáveis em kWh. Estes créditos possuem validade de até 60 meses e podem diminuir sua fatura para a taxa básica mínima de consumo.',
  },
  {
    question: 'O que é o Índice de Reprodução de Cor (IRC) e por que ele importa?',
    answer: 'O IRC mede a fidelidade com que uma fonte de luz artificial revela as cores reais dos objetos, comparada à luz natural do sol (máximo de 100). LEDs de mercado comum costumam ter IRC em torno de 80, gerando tons pálidos ou distorcidos. Nossos projetos utilizam exclusivamente LEDs premium de alta fidelidade com IRC superior a 95 (IRC >95), valorizando decorações, alimentos, peles e diminuindo expressivamente a fadiga ocular em escritórios e cozinhas.',
  },
  {
    question: 'Preciso quebrar paredes ou trocar a fiação existente para ter automação de iluminação?',
    answer: 'Absolutamente não. Nossos sistemas IoT de automação utilizam atuadores sem fio inteligentes instalados diretamente atrás dos interruptores originais já existentes na parede (caixas 4x2 ou 4x4) ou integrados nos bocais das lâmpadas. Toda a intercomunicação ocorre através de redes de barramento Mesh de baixa frequência (como Zigbee), que são imunes a ruídos de Wi-Fi convencional e não sofrem com congestionamentos de conectividade.',
  },
  {
    question: 'Qual o ciclo de manutenção preventiva habitual para as placas fotovoltaicas?',
    answer: 'A manutenção é baixíssima e se resume à limpeza física anual da superfície de vidro dos painéis, que remove poeiras acumuladas, dejetos ou folhagens bloqueantes. Em locais com índice regular de chuva, essa higienização é facilitada de modo quase automático pelo próprio escoamento natural projetado nos ângulos de inclinação dos trilhos de fixação de alumínio.',
  },
  {
    question: 'Qual o tempo de vida estimado de um sistema instalado?',
    answer: 'Os módulos solares vêm com garantia técnica linear de desempenho de 25 anos (retendo pelo menos 84.8% de capacidade geradora no final do termo). Os inversores de onda senoidal pura e microinversores inteligentes possuem estimativa de durabilidade média de 15 a 20 anos, exigindo apenas uma simples troca pontual centralizada de hardware ao longo de toda a vida útil da usina privada solar.',
  },
];

export default function Footer() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <footer className="bg-[#030508] text-white relative border-t border-slate-900 overflow-hidden font-sans">
      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto px-6 py-24 border-b border-white/5 relative z-10 animate-in fade-in duration-500">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-400/10 border border-yellow-400/20 rounded-full text-xs font-bold uppercase tracking-widest text-yellow-400 mb-4 font-mono">
            <HelpCircle className="w-4 h-4" />
            <span>Suporte de Engenharia</span>
          </div>
          <h3 className="text-3xl font-sans font-bold tracking-tight text-white mb-3">
            Dúvidas Técnicas Frequentes
          </h3>
          <p className="text-slate-400 text-sm max-w-sm mx-auto">
            Esclarecimentos imediatos sobre tecnologias de microinversores, cromatografia e protocolos.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className="bg-[#0e121b]/80 border border-slate-800/80 rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(i)}
                  className="w-full flex justify-between items-center p-5 text-left font-bold text-sm text-slate-200 hover:text-yellow-400 transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-yellow-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-slate-400 leading-relaxed border-t border-slate-800/40 bg-slate-950/20">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Footer Links & Copyright */}
      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 md:gap-8 mb-16">
          
          {/* Brand block */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-yellow-400 p-1 flex items-center justify-center">
                <Zap className="w-4 h-4 text-black" />
              </div>
              <span className="font-sans font-extrabold text-base text-white">Lúmen Solis</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              Empresa líder nacional sob medida em projetos luminotécnicos de altíssima fidelidade cromática e plantas de microgeração solar para ambientes residenciais sofisticados.
            </p>
            <div className="flex gap-3">
              <a href="#" className="p-2 bg-white/5 border border-white/10 hover:border-yellow-400 hover:text-yellow-400 rounded-lg transition-all text-slate-400">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-white/5 border border-white/10 hover:border-yellow-400 hover:text-yellow-400 rounded-lg transition-all text-slate-400">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-white/5 border border-white/10 hover:border-yellow-400 hover:text-yellow-400 rounded-lg transition-all text-slate-400">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="text-[10px] font-mono font-bold tracking-widest text-[#64748b] uppercase mb-4">SOLUÇÕES</h4>
            <ul className="space-y-2 text-xs text-slate-350">
              <li><a href="#solucoes" className="hover:text-yellow-400 transition-colors">Energia Fotovoltaica</a></li>
              <li><a href="#solucoes" className="hover:text-yellow-400 transition-colors">Projetos Luminotécnicos</a></li>
              <li><a href="#solucoes" className="hover:text-yellow-400 transition-colors">Automação Residencial Zigbee</a></li>
              <li><a href="#solucoes" className="hover:text-yellow-400 transition-colors">Microinversores de Ponta</a></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="text-[10px] font-mono font-bold tracking-widest text-[#64748b] uppercase mb-4">FERRAMENTAS</h4>
            <ul className="space-y-2 text-xs text-slate-350">
              <li><a href="#simulador" className="hover:text-yellow-400 transition-colors">Simulador de Ambiência</a></li>
              <li><a href="#calculadora" className="hover:text-yellow-400 transition-colors">Calculadora de Radiação Solar</a></li>
              <li><a href="#calculadora" className="hover:text-yellow-400 transition-colors">Telas de Estimativa Econômica</a></li>
              <li><a href="#contato" className="hover:text-yellow-400 transition-colors">Suporte ao Instalador Credenciado</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-[10px] font-mono font-bold tracking-widest text-[#64748b] uppercase mb-4">MATRIZ BRASIL</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>Av. Brigadeiro Faria Lima, 2011</li>
              <li>9º Andar â Pinheiros</li>
              <li>São Paulo - SP, CEP 01452-001</li>
              <li className="pt-2 text-slate-300">Telefone: 0800 591 4321</li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div>
            <span>© 2026 Lúmen Solis Engenharia Ltda. Todos os direitos reservados. CNPJ 12.345.678/0001-90</span>
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-350 transition-colors">Políticas de Privacidade</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-350 transition-colors">Termos de Serviços de Engenharia</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
