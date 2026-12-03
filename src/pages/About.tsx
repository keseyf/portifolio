import { useState } from 'react'
import Loader from '../components/Loader'
import { profile, socials, wallets, type Social, type Wallet } from '../data/socials'

function ArrowIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M3 9l6-6M4 3h5v5" />
    </svg>
  )
}

function useCopy() {
  const [copied, setCopied] = useState(false)
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard indisponível */
    }
  }
  return { copied, copy }
}

function SocialCard({ social }: { social: Social }) {
  const inner = (
    <>
      <div>
        <p className="social__name">{social.name}</p>
        <p className="social__handle">{social.handle}</p>
      </div>
      <ArrowIcon />
    </>
  )

  if (!social.url) return <div className="social is-off">{inner}</div>
  return (
    <a href={social.url} target="_blank" rel="noreferrer noopener" className="social">
      {inner}
    </a>
  )
}

const shorten = (address: string) =>
  address.length > 20 ? `${address.slice(0, 10)}...${address.slice(-6)}` : address

function WalletRow({ wallet }: { wallet: Wallet }) {
  const { copied, copy } = useCopy()
  return (
    <div className="wallet">
      <p className="wallet__name">
        {wallet.name}
        <small>{wallet.ticker}</small>
      </p>
      <button
        type="button"
        onClick={() => copy(wallet.address)}
        title={wallet.address}
        aria-label={`Copiar endereço ${wallet.name}`}
      >
        <span>{shorten(wallet.address)}</span>
        <small>{copied ? 'copiado' : 'copiar'}</small>
      </button>
    </div>
  )
}

export default function About() {
  const [loading, setLoading] = useState(true)
  const [imgOk, setImgOk] = useState(true)
  const { copied, copy } = useCopy()

  if (loading) return <Loader onDone={() => setLoading(false)} />

  return (
    <section className="page page--narrow">
      <div className="dossier">
        <div className="dossier__photo">
          {imgOk ? (
            <img src={profile.avatar} alt={profile.name} onError={() => setImgOk(false)} />
          ) : (
            <span>{profile.name.charAt(0).toUpperCase()}</span>
          )}
        </div>

        <div>
          <p className="t-label">/ subject file</p>
          <h1 className="t-poster dossier__name">{profile.name}</h1>
          <p className="t-credit dossier__role">{profile.role}</p>
          <button type="button" onClick={() => copy(profile.email)} className="chip-btn">
            {profile.email}
            <small>{copied ? 'copiado' : 'copiar'}</small>
          </button>
        </div>
      </div>

      <div className="split">
        <div>
          <h2 className="t-label">Social</h2>
          <div className="social-grid">
            {socials.map((s) => (
              <SocialCard key={s.name} social={s} />
            ))}
          </div>
        </div>

        <div>
          <h2 className="t-label">Donate</h2>
          <div className="wallets">
            {wallets.map((w) => (
              <WalletRow key={w.ticker} wallet={w} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
