import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Classes } from "@/components/classes"
import { Trainers } from "@/components/trainers"
import { Membership } from "@/components/membership"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Classes />
      <Trainers />
      <Membership />
      <Contact />
      <Footer />
    </main>
  )
}
