import { Contacts } from "@/widgets/Contacts"
import { Portfolio } from "@/widgets/Portfolio"
import { ServicesSection } from "@/widgets/Services"
import { Header } from "@/widgets/Header"
import { Footer } from "@/widgets/Footer"
import { HeroSection } from "@/widgets/HeroSection"
import { AboutOlesya } from "@/widgets/AboutOlesya"
import { Process } from "@/widgets/Process"
import { ReviewsSection } from "@/widgets/Reviews"
import { Stack } from "@/shared/ui/Stack"

const MainPage = () => {
  return (
    <Stack
      direction="column"
      align="center"
      gap="64"
    >
      <Header />
      <HeroSection />
      <AboutOlesya />
      <Portfolio />
      <ServicesSection />
      <Process />
      <ReviewsSection />
      <Contacts />
      <Footer />
 
    </Stack>
  )
}

export default MainPage;