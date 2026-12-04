// Modo "Sensitive content":
//  - ON  (padrão): vermelho total, estilo poster
//  - OFF: site todo preto com destaques em vermelho
// A escolha fica salva no navegador da pessoa.

export type Theme = 'red' | 'dark'

const KEY = 'psy-theme'

export function getSavedTheme(): Theme {
  try {
    return localStorage.getItem(KEY) === 'dark' ? 'dark' : 'red'
  } catch {
    return 'red'
  }
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem(KEY, theme)
  } catch {
    /* storage indisponível: só não lembra a escolha */
  }
}
