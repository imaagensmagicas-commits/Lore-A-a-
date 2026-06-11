import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, CheckCircle, Clock, Send, Users, Sparkles, Server } from 'lucide-react';
import { ContactSubmission } from '../types';

const INITIAL_MOCK_LEADS: ContactSubmission[] = [
  {
    id: 'lead-1',
    name: 'Carlos Albuquerque',
    email: 'carlos.albu@gmail.com',
    phone: '(11) 98765-4321',
    city: 'São Paulo - SP',
    interest: 'both',
    message: 'Gostaria de um estudo de viabilidade técnica para instalar placas solares em meu sobrado e automatizar a iluminação do jardim de inverno.',
    date: '11/06/2026, 14:15',
  },
  {
    id: 'lead-2',
    name: 'Clínica Sorriso Clean',
    email: 'administrativo@sorrisoclean.com.br',
    phone: '(21) 3211-5400',
    city: 'Rio de Janeiro - RJ',
    interest: 'lighting',
    message: 'Precisamos reajustar o espectro de iluminação inteligente de nossas salas de procedimento para maior conforto dos cirurgiões e diminuição da conta.',
    date: '10/06/2026, 09:30',
  }
];

export default function ContactForm() {
  const [submissions, setSubmissions] = useState<ContactSubmission[]>(() => {
    const saved = localStorage.getItem('lumen_solis_leads');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_MOCK_LEADS;
      }
    }
    return INITIAL_MOCK_LEADS;
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    interest: 'both' as 'solar' | 'lighting' | 'both' | 'commercial',
    message: '',
  });

  const [success, setSuccess] = useState(false);
  const [showAdminLeads, setShowAdminLeads] = useState(false);

  useEffect(() => {
    localStorage.setItem('lumen_solis_leads', JSON.stringify(submissions));
  }, [submissions]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Por favor, preencha nome, e-mail e telefone de contato.');
      return;
    }

    const newLead: ContactSubmission = {
      id: `lead-${Date.now()}`,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      city: formData.city || 'Não informada',
      interest: formData.interest,
      message: formData.message || 'Sem mensagem adicional.',
      date: new Date().toLocaleString('pt-BR', { hour12: false }).slice(0, 17),
    };

    setSubmissions((prev) => [newLead, ...prev]);
    setSuccess(true);
    
    // Clear inputs
    setFormData({
      name: '',
      email: '',
      phone: '',
      city: '',
      interest: 'both',
      message: '',
    });

    // Timeout success state
    setTimeout(() => {
      setSuccess(false);
    }, 6000);
  };

  const deleteLead = (id: string) => {
    setSubmissions((prev) => prev.filter((lead) => lead.id !== id));
  };

  const getInterestBadge = (interest: string) => {
    switch (interest) {
      case 'solar':
        return <span className="bg-yellow-400/10 text-yellow-450 border border-yellow-450/20 text-[10px] uppercase font-mono px-2 py-0.5 rounded-full font-bold">Apenas Solar</span>;
      case 'lighting':
        return <span className="bg-yellow-400/10 text-yellow-450 border border-yellow-450/20 text-[10px] uppercase font-mono px-2 py-0.5 rounded-full font-bold">Apenas Luz</span>;
      case 'both':
        return <span className="bg-yellow-400/10 text-yellow-400 border border-yellow-450/20 text-[10px] uppercase font-mono px-2 py-0.5 rounded-full font-bold">Solução Completa</span>;
      default:
        return <span className="bg-yellow-400/10 text-yellow-400 border border-yellow-450/20 text-[10px] uppercase font-mono px-2 py-0.5 rounded-full font-bold">Corporativo</span>;
    }
  };

  return (
    <section id="contato" className="py-24 bg-[#05070a] text-white relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Informational Column - 5 Columns */}
          <div className="lg:col-span-5 font-sans">
            <span className="text-xs font-mono tracking-widest text-yellow-400 uppercase block mb-3">
              Fale Conosco
            </span>
            <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-white mb-6 leading-tight">
              Inicie o Seu Caminho de Sustentabilidade
            </h2>
            <p className="text-slate-400 mb-10 leading-relaxed">
              Tem alguma dúvida sobre viabilidade fotovoltaica ou deseja desenhar um projeto luminotécnico para sua arquitetura? Nossa equipe de engenheiros seniores está pronta para entregar a melhor estimativa técnica e financeira.
            </p>

            {/* Direct Channels */}
            <div className="space-y-6">
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-xl bg-[#0e121b] border border-slate-800/80 flex items-center justify-center text-yellow-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block font-mono">ENGENHARIA E VENDAS</span>
                  <span className="font-bold text-white font-sans block">0800 591 4321</span>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-xl bg-[#0e121b] border border-slate-800/80 flex items-center justify-center text-yellow-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block font-mono">SUPORTE E ORÇAMENTOS</span>
                  <span className="font-bold text-white font-sans block">contato@lumensolis.com.br</span>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-xl bg-[#0e121b] border border-slate-800/80 flex items-center justify-center text-yellow-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block font-mono">NOSSA MATRIZ</span>
                  <span className="font-semibold text-white font-sans block">Av. Faria Lima, 2011 — Jardim Paulistano, SP</span>
                </div>
              </div>
            </div>

            {/* Decorative Hours notice */}
            <div className="mt-10 p-4 bg-yellow-400/5 border border-yellow-400/20 rounded-xl flex items-start gap-3">
              <Clock className="w-5 h-5 text-yellow-450 shrink-0 mt-0.5 animate-pulse" />
              <div className="text-xs text-slate-400 leading-relaxed">
                <span className="font-bold text-white block">Tempo Médio de Atendimento:</span>
                Retornamos propostas dimensionadas em até <b className="text-yellow-400 font-bold">4 horas úteis</b> contadas do envio dos dados climáticos iniciais.
              </div>
            </div>
          </div>

          {/* Form Column - 7 Columns */}
          <div className="lg:col-span-7 font-sans">
            <div className="bg-[#0e121b] border border-slate-800/80 rounded-2xl p-6 md:p-8">
              
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 text-center"
                  >
                    <div className="w-16 h-16 bg-yellow-400/10 text-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6 border border-yellow-400/20 animate-bounce">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Mensagem Recebida com Sucesso!</h3>
                    <p className="text-slate-400 max-w-md mx-auto text-sm leading-relaxed mb-6">
                      Seus dados foram integrados com sucesso. Nossa equipe de engenharia iniciará instantaneamente o estudo de radiação média e simulações para sua localidade.
                    </p>
                    <span className="text-xs text-yellow-400 font-mono">ID CONSULTA REGISTRADO: LS-{Math.floor(Math.random() * 90000) + 10000}</span>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="text-lg font-bold text-white border-b border-slate-800/40 pb-3 mb-4">
                      Solicitar Proposta Comercial Gratuita
                    </h3>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-slate-400 block mb-1">Nome Completo *</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                          placeholder="Ex: Carlos Silva"
                          className="w-full px-4 py-2.5 bg-[#05070a]/60 border border-slate-800/80 rounded-xl focus:border-yellow-400 focus:bg-[#05070a]/90 focus:ring-1 focus:ring-yellow-400 outline-none text-sm transition-all text-white placeholder-slate-600"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-400 block mb-1">E-mail Corporativo ou Pessoal *</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                          placeholder="Ex: seu@email.com"
                          className="w-full px-4 py-2.5 bg-[#05070a]/60 border border-slate-800/80 rounded-xl focus:border-yellow-400 focus:bg-[#05070a]/90 focus:ring-1 focus:ring-yellow-400 outline-none text-sm transition-all text-white placeholder-slate-600"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-slate-400 block mb-1">Telefone (WhatsApp) *</label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                          placeholder="Ex: (11) 99999-9999"
                          className="w-full px-4 py-2.5 bg-[#05070a]/60 border border-slate-800/80 rounded-xl focus:border-yellow-400 focus:bg-[#05070a]/90 focus:ring-1 focus:ring-yellow-400 outline-none text-sm transition-all text-white placeholder-slate-600"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-400 block mb-1">Cidade / Estado de Instalação</label>
                        <input
                          type="text"
                          value={formData.city}
                          onChange={(e) => setFormData((prev) => ({ ...prev, city: e.target.value }))}
                          placeholder="Ex: São Paulo - SP"
                          className="w-full px-4 py-2.5 bg-[#05070a]/60 border border-slate-800/80 rounded-xl focus:border-yellow-400 focus:bg-[#05070a]/90 focus:ring-1 focus:ring-yellow-400 outline-none text-sm transition-all text-white placeholder-slate-600"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-400 block mb-1">Desejo solução para:</label>
                      <select
                        value={formData.interest}
                        onChange={(e: any) => setFormData((prev) => ({ ...prev, interest: e.target.value }))}
                        className="w-full px-4 py-2.5 bg-[#05070a]/60 border border-slate-800/80 rounded-xl focus:border-yellow-400 focus:bg-[#05070a]/90 focus:ring-1 focus:ring-yellow-400 outline-none text-sm transition-all text-white cursor-pointer"
                      >
                        <option value="both" className="bg-[#0e121b]">Completo: Energia Fotovoltaica + Iluminação Inteligente</option>
                        <option value="solar" className="bg-[#0e121b]">Geração Solar Fotovoltaica apenas</option>
                        <option value="lighting" className="bg-[#0e121b]">Iluminação & Automação IoT apenas</option>
                        <option value="commercial" className="bg-[#0e121b]">Corporativos / Grandes Empreendimentos</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-400 block mb-1">Descreva brevemente sua necessidade (Opcional)</label>
                      <textarea
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                        placeholder="Ex: Gostaria de cobrir meu telhado de 60m² com microinversores..."
                        className="w-full px-4 py-2.5 bg-[#05070a]/60 border border-slate-800/80 rounded-xl focus:border-yellow-400 focus:bg-[#05070a]/90 focus:ring-1 focus:ring-yellow-400 outline-none text-sm transition-all text-white placeholder-slate-600 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-yellow-400 hover:bg-yellow-300 text-black font-extrabold text-xs uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer mt-4"
                    >
                      <Send className="w-4 h-4" />
                      <span>Enviar e Agendar Estudo de Viabilidade</span>
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
