export type ProjectStatus = 'live' | 'wip' | 'coming soon'

export interface Project {
  title: string
  /** Ano(s) do projeto, exibido no topo do card */
  year: string
  /** Tipo de projeto, em uma linha curta */
  kind: string
  description: string
  /** Destaques técnicos (2 a 4 itens curtos) */
  highlights: string[]
  status: ProjectStatus
  tech: string[]
  url?: string
  /**
   * Opcional: imagem de preview (ex.: '/previews/pipizza.jpg' dentro de public/).
   * Sem ela, o visualizer carrega o próprio site num iframe em miniatura.
   * Use imagem se algum site bloquear iframe ou ficar pesado demais.
   */
  preview?: string
}

// Edite/adicione seus projetos aqui, na ordem em que devem aparecer.
// Se tiver `url`, aparece o botão de acesso e o preview ao vivo.
export const projects: Project[] = [
  {
    title: 'PSYFETCH',
    year: '2026',
    kind: 'Ferramentas web · Vídeos e PDF',
    description:
      'Caixa de ferramentas com visual de pôster de terror: baixa vídeos do TikTok, YouTube, Instagram e X a partir de um link e transforma fotos em PDF direto no navegador. A API própria em Fastify usa yt-dlp e ffmpeg, roda em Docker e não usa banco de dados.',
    highlights: [
      'Prévia do vídeo e escolha de qualidade antes de baixar',
      'Foto para PDF com reordenação e rotação, sem enviar as imagens a servidores',
      'API protegida por chave, com cooldown por IP e links temporários de download',
    ],
    status: 'live',
    tech: ['react', 'vite', 'typescript', 'tailwindcss', 'fastify', 'docker'],
    url: 'https://psyfetch.vercel.app/',
  },
  // {
  //   title: 'Família Imports',
  //   year: '2025',
  //   kind: 'Loja de vestuário · Gestão de pedidos',
  //   description:
  //     'Aplicação de vendas de roupas com painel administrativo completo, cobrindo todo o ciclo de pedidos e produtos: criação, edição e exclusão, com dados persistidos em banco relacional.',
  //   highlights: [
  //     'CRUD completo de produtos e pedidos',
  //     'Área administrativa separada da vitrine',
  //     'Stack tipada de ponta a ponta com TypeScript e Prisma',
  //   ],
  //   status: 'live',
  //   tech: ['react', 'vite', 'typescript', 'mysql', 'prisma', 'tailwindcss'],
  //   url: 'https://familiaimports.vercel.app/',
  // },
  // {
  //   title: 'Ópera Rio',
  //   year: '2025',
  //   kind: 'Concurso Dell · Empresa fictícia',
  //   description:
  //     'Site institucional de uma empresa fictícia criado para um concurso da Dell, cujo desafio era propor um negócio viável para o futuro. Desenvolvido individualmente em menos de quatro dias, com fluxo de doações integrado.',
  //   highlights: [
  //     'Projeto completo entregue em menos de 4 dias, solo',
  //     'Funcionalidade de doações',
  //     'Front-end em React com back-end em Prisma + MySQL',
  //   ],
  //   status: 'live',
  //   tech: ['react', 'vite', 'typescript', 'mysql', 'prisma', 'tailwindcss'],
  //   url: 'https://opera-rio.vercel.app/',
  // },
  // {
  //   title: 'Pipizza',
  //   year: '2023 — 2025',
  //   kind: 'Site de pizzaria · Carrinho de compras',
  //   description:
  //     'Primeiro projeto desenvolvido com padrão profissional, usando apenas HTML, CSS e JavaScript puros. Criado em 2023 e revisitado em 2025 para receber um carrinho de compras funcional (sem checkout).',
  //   highlights: [
  //     'Sem frameworks: HTML, CSS e JavaScript puros',
  //     'Carrinho de compras adicionado em 2025',
  //     'Base do meu estudo de layout e interação',
  //   ],
  //   status: 'live',
  //   tech: ['html', 'css', 'javascript'],
  //   url: 'https://pipizza.vercel.app/',
  // },
]
