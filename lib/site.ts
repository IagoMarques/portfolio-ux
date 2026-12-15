// Tudo o que é "você" no site mora aqui. Troque os placeholders entre colchetes.
export const site = {
  name: 'Iago Marques',
  email: 'iagofariasmarques@gmail.com',
  // Textos com versão em inglês (en) e português (pt)
  headline: { en: ['Product design', 'for complex systems'], pt: ['Product design', 'para sistemas complexos'] },
  roleLines: { en: ['Sr. Product', 'Designer'], pt: ['Sr. Product', 'Designer'] },
  locationLines: { en: ['Based in', 'Fortaleza, Brazil'], pt: ['Baseado em', 'Fortaleza, Brasil'] },
  available: { en: 'Currently available for work', pt: 'Disponível para novos projetos' },
  // Cor das estações no terreno 3D do topo
  accent: '#67FF54',
  socials: [
    { label: 'LinkedIn', href: '#' },
    { label: 'Dribbble', href: '#' },
    { label: 'Instagram', href: '#' },
  ],
  // Faixa de imagens da seção de contato (caminhos em /public). Vazio = placeholder.
  strip: [
    { src: '/strip/strip-1.jpg', w: 384, h: 435, top: 40 },
    { src: '/strip/strip-2.jpg', w: 468, h: 331, top: 0 },
    { src: '/strip/strip-3.jpg', w: 435, h: 435, top: 88 },
    { src: '/strip/strip-4.jpg', w: 337, h: 505, top: 24 },
  ],
  description:
    'Iago Marques — Senior Product Designer for critical operational systems. Based in Fortaleza, Brazil.',
};
