
import React from 'react';
import { 
  Linkedin, 
  Award, 
  Code2, 
  Database, 
  Workflow, 
  Zap,
  Activity,
  Cpu,
  Globe,
  Sparkles,
  Layout,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  Webhook
} from 'lucide-react';

export const CONTENT = {
  profile: {
    name: "Felipe R. Antonelli",
    headline: "Software Engineer II | Systems Analysis & Architecture",
    avatarAlt: "Felipe R. Antonelli",
    socials: [
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/felipe-rodrigues-antonelli-00005996",
        icon: <Linkedin size={18} />
      }
    ],
    cvUrl: "/assets/Felipe_R_Antonelli_CV.pdf"
  },
  hero: {
    title: "Felipe R. Antonelli",
    subtitle: "Software Engineer II | Systems Analysis & Architecture",
    pitch: [
      {
        title: "Estabilidade operacional",
        description: "Investigo rápido, isolo a causa raiz, proponho correção e valido impacto. Resultado: menos reincidência e menor tempo de análise."
      },
      {
        title: "Causa raiz e prevenção",
        description: "Conecto sintomas (logs, comportamento e dados) ao fluxo real do sistema. Entrego ações: correção de lógica e validações preventivas."
      },
      {
        title: "Arquitetura e IA aplicada",
        description: "Forte em lógica e integrações; previno falhas por inconsistência. Uso IA para acelerar diagnóstico e automações."
      }
    ],
    tagline: "Experiência em sistemas financeiros, e-learning e RH, com foco em disponibilidade e previsibilidade operacional."
  },
  achievements: [
    { title: "Certificação Microsoft – AZ-900", icon: <Award size={18} className="text-blue-400" /> },
    { title: "Formação AI Coding – NoCode StartUp", icon: <Cpu size={18} className="text-purple-400" /> },
    { title: "Supabase + SaaS Architecture", icon: <Database size={18} className="text-emerald-400" /> },
    { title: "Agentes de IA com N8N", icon: <Workflow size={18} className="text-orange-400" /> },
    { title: "GitHub & API Integrations", icon: <Code2 size={18} className="text-indigo-400" /> },
    { title: "Gateways & Z-API (WhatsApp)", icon: <Globe size={18} className="text-cyan-400" /> },
    { title: "Python & AI Workflows", icon: <Activity size={18} className="text-yellow-400" /> },
    { title: "Cloud & Conversion Optimization", icon: <Zap size={18} className="text-amber-400" /> }
  ],
  projects: [
    {
      title: "360dias",
      description: "Sistema completo de agendamentos Multi-Serviços Multi-Tenant (catálogo + agenda + operação). Solução robusta para gestão de serviços em escala.",
      link: "https://360.dias.com.br",
      tags: ["Agendamentos", "Multi-Tenant", "Supabase", "React"]
    }
  ],
  cases: [
    {
      id: 1,
      title: "Normalização de dados e RLS",
      problem: "Duplicação de atributos causavam divergência de nomes exibidos em telas diferentes.",
      action: "Normalização e centralização de dados pessoais, revisão de relacionamentos e migração segura.",
      result: "Consistência de exibição e base de dados preparada para evolução."
    },
    {
      id: 2,
      title: "Agenda Determinística",
      problem: "Timezone/cálculos não determinísticos afetavam exibição de horas e geravam conflitos de slots.",
      action: "Adoção de timezone determinístico e expiração de locks para evitar dupla reserva.",
      result: "Exibição consistente entre dispositivos e redução drástica de conflitos."
    },
    {
      id: 3,
      title: "Sincronização via APIs",
      problem: "Necessidade de sincronizar eventos e evoluir integrações externas com segurança.",
      action: "Aprofundamento em GitHub e simulações em Localhost com React + serviços auxiliares.",
      result: "Base sólida para integrações escaláveis e automações orientadas a eventos."
    }
  ],
  skills: [
    { name: "n8n", icon: <Workflow size={16} className="text-orange-400" /> },
    { name: "Lovable", icon: <Sparkles size={16} className="text-pink-400" /> },
    { name: "Supabase", icon: <Database size={16} className="text-emerald-500" /> },
    { name: "Architecture", icon: <Layout size={16} className="text-indigo-400" /> },
    { name: "RCA Analysis", icon: <ShieldAlert size={16} className="text-red-400" /> },
    { name: "Data Consistency", icon: <ShieldCheck size={16} className="text-green-400" /> },
    { name: "Local Dev", icon: <Terminal size={16} className="text-slate-400" /> },
    { name: "API Integration", icon: <Webhook size={16} className="text-sky-400" /> }
  ]
};
