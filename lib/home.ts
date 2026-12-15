import type { Bi } from './work';

// Seções da home depois dos trabalhos. Texto em português aprovado primeiro; o inglês vem depois.

// Escondida até o texto ser revisto
export const showHowIWork = false;

export const howIWork: { title: Bi; text: Bi }[] = [
  { title: 'Ir à fonte', text: 'Converso com quem vive o problema antes de desenhar qualquer tela.' },
  { title: 'Mapear o processo inteiro', text: 'Desenho o fluxo do começo ao fim, para que cada tela seja uma etapa dele, e não uma tela solta.' },
  { title: 'Testar várias versões cedo', text: 'Com IA, monto rápido variações de protótipo da mesma ideia e testo antes de escolher a direção.' },
  { title: 'Ensinar a IA o padrão de cada projeto', text: 'Crio regras próprias para a IA seguir, para que o resultado tenha a identidade e as regras daquele projeto, e não o padrão genérico da ferramenta.' },
  { title: 'Documentar para quem vai construir', text: 'Transformo as decisões em documentação clara para o desenvolvimento, com regras, estados e exceções.' },
];

export const howIWorkClose: Bi =
  'A IA acelera o que é repetitivo e segue as regras que eu defino. As decisões e a validação com quem usa continuam comigo.';

export const experience: { period: Bi; where: Bi; what: Bi; href?: string }[] = [
  {
    period: '2024 — hoje',
    where: 'GreenTech Solutions',
    what: 'Product designer único do GreenData Pro, plataforma de monitoramento ambiental.',
    href: '/work/greendata-pro',
  },
  {
    period: '2023',
    where: 'Escritório de contabilidade para prefeituras',
    what: 'Product designer único de um sistema de fluxos de despesa municipal.',
    href: '/work/municipal-expense-workflows',
  },
  {
    period: '2022',
    where: 'Clínica-escola de psicologia',
    what: 'Product designer num time de três, numa plataforma de gestão clínica.',
    href: '/work/gestao-clinica',
  },
];
