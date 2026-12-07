// ─────────────────────────────────────────────────────────────
//  Edite aqui: perfil e redes sociais.
//  Deixe a URL vazia ('') enquanto não tiver o link — o card
//  aparece apagado e sem clique até você preencher.
// ─────────────────────────────────────────────────────────────

// Links (cole as URLs completas aqui)
export const GITHUB_URL = 'https://github.com/keseyf'
export const INSTAGRAM_URL = 'https://www.instagram.com/psy.flpi/'
export const TWITTER_URL = 'https://x.com/seufilipi'
export const LETTERBOXD_URL = 'https://letterboxd.com/deffectux/'
export const LASTFM_URL = 'https://www.last.fm/pt/user/fyex86'
export const YOUTUBE_URL = 'https://www.youtube.com/@fallhaha'
export const TIKTOK_URL = 'https://www.tiktok.com/@iwardeann'
export const DISCORD_URL = 'https://discord.com/users/1212928554246082651'

// Handles exibidos embaixo do nome de cada rede
export const GITHUB_HANDLE = '@keseyf'
export const INSTAGRAM_HANDLE = '@psy.flpi'
export const TWITTER_HANDLE = '@seufilipi'
export const YOUTUBE_HANDLE = '@fallhaha'
export const TIKTOK_HANDLE = '@iwardeann'
export const DISCORD_HANDLE = 'psy.flpi'
export const LETTERBOXD_HANDLE = '@deffectux'
export const LASTFM_HANDLE = '@fyex86'

// Perfil (página About)
export const profile = {
  name: 'PSY.FLPI',
  role: 'Developer, Analyst & Designer — Felipe',
  email: 'felipedeev@gmail.com',
  // Coloque sua foto em public/avatar.jpg (se não existir, aparece um placeholder)
  avatar: '/avatar.jpg',
}

export interface Social {
  name: string
  handle: string
  url: string
}

export const socials: Social[] = [
  { name: 'GitHub', handle: GITHUB_HANDLE, url: GITHUB_URL },
  { name: 'Instagram', handle: INSTAGRAM_HANDLE, url: INSTAGRAM_URL },
  { name: 'TikTok', handle: TIKTOK_HANDLE, url: TIKTOK_URL },
  { name: 'Twitter / X', handle: TWITTER_HANDLE, url: TWITTER_URL },
  { name: 'Letterboxd', handle: LETTERBOXD_HANDLE, url: LETTERBOXD_URL },
  { name: 'Last.fm', handle: LASTFM_HANDLE, url: LASTFM_URL },
  { name: 'YouTube', handle: YOUTUBE_HANDLE, url: YOUTUBE_URL },
  { name: 'Discord', handle: DISCORD_HANDLE, url: DISCORD_URL },
]


// ─────────────────────────────────────────────────────────────
//  Carteiras (seção DONATE da página About)
// ─────────────────────────────────────────────────────────────
export const BTC_ADDRESS = 'bc1q9r7xnrl7qtyxhsvwmpn63g6l0wja2rmudyltpe'
export const ETH_ADDRESS = '0x2238C552b408Ed1756EFa89A1f242eF5A44dde1D'
export const XMR_ADDRESS = '49aAcqiKYpD9nJJFeMWQ1SPzniFNppcWYbxXhHQwuJYX'
 
export interface Wallet {
  name: string
  ticker: string
  address: string
}
 
export const wallets: Wallet[] = [
  { name: 'Bitcoin', ticker: 'BTC', address: BTC_ADDRESS },
  { name: 'Ethereum', ticker: 'ETH', address: ETH_ADDRESS },
  { name: 'Monero', ticker: 'XMR', address: XMR_ADDRESS },
]