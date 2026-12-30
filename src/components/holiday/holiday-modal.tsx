'use client'

import { useEffect, useState } from 'react'
import { isHolidayRecessActive } from './dates'

const DISMISSED_KEY = 'holiday-recess-2026-dismissed'

export default function HolidayModal() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (isHolidayRecessActive() && !localStorage.getItem(DISMISSED_KEY)) {
      setIsOpen(true)
    }
  }, [])

  const close = () => {
    localStorage.setItem(DISMISSED_KEY, 'true')
    setIsOpen(false)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative lg:w-full w-[90%] rounded-lg bg-[#0F1111] p-6 sm:max-w-md sm:p-6 border border-brain-hover">
        <button
          type="button"
          onClick={close}
          aria-label="Fechar"
          className="absolute right-4 top-4 text-stone-400 hover:text-white"
        >
          ✕
        </button>

        <div className="mb-4 text-center">
          <h2 className="mb-2 lg:text-2xl text-lg font-semibold font-bergenregular text-white ">
            Estamos em recesso
          </h2>
          <p className="text-base text-brain-text ">
            De <span className="text-brain-span">30/12</span> a{' '}
            <span className="text-brain-span">13/01</span> nossa equipe estará
            em recesso. A loja continua aberta para navegação e compras, mas
            pedidos feitos nesse período só serão processados a partir de 14/01.
          </p>
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={close}
            className="rounded-md bg-brain-hover px-6 py-2 lg:text-base font-medium text-white hover:opacity-90 text-base font-bergenregular"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  )
}
