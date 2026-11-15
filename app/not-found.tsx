import Link from 'next/link'
import { Terminal } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="relative min-h-screen flex items-center justify-center bg-void px-6">
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="relative w-full max-w-lg card-glass rounded-2xl border border-white/5 p-6 font-mono text-sm">
        <div className="flex gap-1.5 mb-5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        </div>
        <p className="text-neon-cyan">pablo@martinez:~$ cd ./esta-pagina</p>
        <p className="mt-2 text-red-400">error 404: ruta no encontrada · route not found</p>
        <p className="mt-2 text-gray-500">La página que buscas no existe o se ha movido.</p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-neon-cyan/40 text-neon-cyan hover:border-neon-cyan hover:bg-neon-cyan/5 transition-colors"
        >
          <Terminal className="w-4 h-4" />
          cd ~ <span className="text-gray-500">· volver al inicio</span>
        </Link>
      </div>
    </main>
  )
}
