import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const trainers = [
  {
    id: 1,
    name: "Alex Johnson",
    specialty: "Strength & Conditioning",
    bio: "Certified personal trainer with 8+ years of experience.",
    image: "/professional-male-fitness-trainer.jpg",
  },
  {
    id: 2,
    name: "Marcus Chen",
    specialty: "Yoga & Flexibility",
    bio: "Yoga instructor with a passion for holistic wellness.",
    image: "/professional-male-yoga-instructor.jpg",
  },
  {
    id: 3,
    name: "James Rodriguez",
    specialty: "HIIT & Cardio",
    bio: "Certified fitness coach specializing in high-intensity training.",
    image: "/professional-male-cardio-trainer.jpg",
  },
  {
    id: 4,
    name: "David Thompson",
    specialty: "Nutrition & Wellness",
    bio: "Sports nutritionist and wellness specialist.",
    image: "/professional-male-nutritionist.jpg",
  },
]

export function Trainers() {
  return (
    <section id="trainers" className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Meet Our Trainers</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Expert trainers ready to guide you on your fitness journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((trainer) => (
            <Card key={trainer.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square overflow-hidden">
                <img
                  src={trainer.image || "/placeholder.svg"}
                  alt={trainer.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">{trainer.name}</CardTitle>
                <CardDescription className="text-accent font-semibold">{trainer.specialty}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{trainer.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
