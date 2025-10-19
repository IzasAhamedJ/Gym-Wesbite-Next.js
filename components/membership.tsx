import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const plans = [
  {
    id: 1,
    name: "Basic",
    price: "$29",
    period: "/month",
    description: "Perfect for getting started",
    features: [
      "Gym access during off-peak hours",
      "Basic equipment access",
      "Community access",
      "Monthly fitness assessment",
    ],
    highlighted: false,
  },
  {
    id: 2,
    name: "Premium",
    price: "$59",
    period: "/month",
    description: "Most popular choice",
    features: [
      "24/7 gym access",
      "All equipment access",
      "Unlimited classes",
      "Personal trainer consultation",
      "Nutrition guidance",
      "Priority booking",
    ],
    highlighted: true,
  },
  {
    id: 3,
    name: "Elite",
    price: "$99",
    period: "/month",
    description: "Ultimate fitness experience",
    features: [
      "24/7 gym access",
      "All equipment access",
      "Unlimited classes",
      "Dedicated personal trainer",
      "Nutrition & meal planning",
      "Priority booking",
      "Spa & recovery access",
      "Guest privileges",
    ],
    highlighted: false,
  },
]

export function Membership() {
  return (
    <section id="membership" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Membership Plans</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect plan for your fitness goals
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className={`relative transition-all ${
                plan.highlighted ? "ring-2 ring-accent shadow-xl scale-105" : "hover:shadow-lg"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full ${
                    plan.highlighted
                      ? "bg-accent text-accent-foreground hover:bg-accent/90"
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                  }`}
                >
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
