import { MessageCircle } from 'lucide-react'
import { asset, contacts } from '../data'

export default function FloatingMessage() {
  const messenger = contacts.find((c) => c.id === 'messenger')
  return (
    <a className="fab" href={messenger.href} target="_blank" rel="noopener noreferrer" aria-label="Message me on Messenger">
      <img src={asset('rj-photo.jpg')} alt="" width="44" height="44" />
      <span className="mono">Message me</span>
      <MessageCircle size={18} aria-hidden="true" />
    </a>
  )
}
