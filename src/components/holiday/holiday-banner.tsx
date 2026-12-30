import { isHolidayRecessActive } from './dates'

export default function HolidayBanner() {
  if (!isHolidayRecessActive()) return null

  return (
    <div className="w-full bg-brain-hover px-3 py-2 text-center text-white sm:px-6">
      <p className="text-sm lg:text-base font-semibold">
        Estamos em recesso de 30/12 a 13/01
      </p>
      <p className="text-sm lg:text-base">
        Pedidos feitos agora serão processados a partir de 14/01
      </p>
    </div>
  )
}
