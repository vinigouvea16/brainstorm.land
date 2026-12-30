import '../../globals.css'
import HeaderStore from '@/components/store-components/header'
import Footer from '@/components/landing-page/footer'
import HolidayBanner from '@/components/holiday/holiday-banner'

export default function ProductHandleLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div>
      <HolidayBanner />
      <HeaderStore />
      {children}
      <Footer />
    </div>
  )
}
