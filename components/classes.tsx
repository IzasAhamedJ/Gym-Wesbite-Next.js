import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const classes = [
  {
    id: 1,
    name: "High-Intensity Interval Training",
    description: "Burn maximum calories in minimum time with our HIIT classes.",
    icon: "⚡",
    schedule: "Mon, Wed, Fri - 6:00 PM",
    level: "Intermediate",
  },
  {
    id: 2,
    name: "Yoga & Flexibility",
    description: "Improve flexibility, balance, and mental clarity.",
    icon: "🧘",
    schedule: "Tue, Thu, Sat - 9:00 AM",
    level: "All Levels",
  },
  {
    id: 3,
    name: "Strength Training",
    description: "Build muscle and increase your overall strength.",
    icon: "🏋️",
    schedule: "Mon, Wed, Fri - 7:00 PM",
    level: "Beginner to Advanced",
  },
  {
    id: 4,
    name: "Spin & Cardio",
    description: "High-energy cycling classes that build endurance.",
    icon: "🚴",
    schedule: "Tue, Thu, Sat - 6:30 PM",
    level: "All Levels",
  },
  {
    id: 5,
    name: "Boxing Fitness",
    description: "Learn boxing techniques while getting an amazing workout.",
    icon: "🥊",
    schedule: "Mon, Wed, Fri - 5:30 PM",
    level: "Intermediate",
  },
  {
    id: 6,
    name: "Pilates Core",
    description: "Strengthen your core and improve posture.",
    icon: "💪",
    schedule: "Tue, Thu, Sat - 10:30 AM",
    level: "All Levels",
  },
]

export function Classes() {
  return (
    <section id="classes" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Our Classes</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose from a variety of classes designed to challenge and inspire you
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((cls) => (
            <Card key={cls.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="text-4xl mb-2">{cls.icon}</div>
                <CardTitle>{cls.name}</CardTitle>
                <CardDescription>{cls.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm font-semibold text-foreground">Schedule</p>
                  <p className="text-sm text-muted-foreground">{cls.schedule}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Level</p>
                  <p className="text-sm text-muted-foreground">{cls.level}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
