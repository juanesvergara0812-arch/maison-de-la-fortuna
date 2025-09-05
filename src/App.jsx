import React from 'react'
import { motion } from 'framer-motion'
import { Crown, Instagram, PhoneCall } from 'lucide-react'

const WHATSAPP_LINK = "https://wa.me/573001234567?text=Hola%20Maison%20de%20la%20Fortuna,%20quiero%20encargar%20un%20reloj%20de%20lujo"
const IG_USER = "MaisonDeLaFortuna"

export default function App() {
  return (
    <div className="min-h-screen bg-black text-zinc-100">
      <header className="p-6 border-b border-zinc-800 flex items-center justify-between">
        <h1 className="font-serif text-xl flex items-center gap-2">
          <Crown className="h-5 w-5 text-yellow-400"/> Maison de la Fortuna
        </h1>
        <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="bg-yellow-500 text-black px-4 py-2 rounded-xl font-semibold">
          Encargar ahora
        </a>
      </header>

      <main className="px-6 py-20 text-center max-w-3xl mx-auto">
        <motion.h2 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="font-serif text-4xl mb-6">
          Relojes de lujo por encargo
        </motion.h2>
        <p className="text-zinc-300 text-lg mb-8">Acceso a cualquier reloj exclusivo del mundo. Elegancia eterna.</p>
        <p className="italic text-zinc-400 mb-12">Only for money lovers.</p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="bg-yellow-500 hover:bg-yellow-400 text-black px-5 py-3 rounded-xl font-semibold flex items-center gap-2 justify-center">
            <PhoneCall className="h-4 w-4"/> Hablar por WhatsApp
          </a>
          <a href={`https://instagram.com/${IG_USER}`} target="_blank" rel="noreferrer" className="bg-zinc-200 text-black hover:bg-zinc-100 px-5 py-3 rounded-xl font-semibold flex items-center gap-2 justify-center">
            <Instagram className="h-4 w-4"/> Ver Instagram
          </a>
        </div>
      </main>
    </div>
  )
}
