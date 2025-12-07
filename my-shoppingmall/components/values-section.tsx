import { Card } from "@/components/ui/card"
import { Heart, Lightbulb, HandshakeIcon } from "lucide-react"

export function ValuesSection() {
  const values = [
    {
      icon: Heart,
      number: "01",
      title: "독자 사랑",
      description: "모든 결정의 중심에는 독자가 있습니다. 독자의 행복한 독서 경험을 위해 끊임없이 노력합니다.",
    },
    {
      icon: Lightbulb,
      number: "02",
      title: "혁신과 도전",
      description: "변화를 두려워하지 않고, 더 나은 서비스를 위해 끊임없이 혁신하고 도전합니다.",
    },
    {
      icon: HandshakeIcon,
      number: "03",
      title: "상생과 협력",
      description: "출판사, 저자, 독립서점과 함께 건강한 독서 생태계를 만들어갑니다.",
    },
  ]

  return (
    <section id="values" className="border-b bg-muted/30 py-24 md:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            우리의 핵심 가치
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            북스토리를 움직이는 세 가지 철학입니다.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {values.map((value, index) => (
            <Card
              key={index}
              className="relative overflow-hidden border-border/50 bg-card p-8 transition-all hover:shadow-lg"
            >
              <div className="absolute right-4 top-4 text-6xl font-bold text-primary/10">{value.number}</div>
              <div className="relative mb-6 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10">
                <value.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-4 text-2xl font-bold">{value.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{value.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
