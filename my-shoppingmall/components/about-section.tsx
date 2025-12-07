import { Card } from "@/components/ui/card"
import { Book, Users, TrendingUp, Award } from "lucide-react"

export function AboutSection() {
  const features = [
    {
      icon: Book,
      title: "다양한 도서 큐레이션",
      description: "전문 큐레이터가 엄선한 양질의 도서를 매일 추천합니다.",
    },
    {
      icon: Users,
      title: "독자 중심 서비스",
      description: "독자의 목소리에 귀 기울이며 최상의 서비스를 제공합니다.",
    },
    {
      icon: TrendingUp,
      title: "지속적인 성장",
      description: "30년간 꾸준히 성장하며 업계를 선도해왔습니다.",
    },
    {
      icon: Award,
      title: "신뢰와 품질",
      description: "정품 도서와 빠른 배송으로 고객 만족을 실현합니다.",
    },
  ]

  return (
    <section id="about" className="border-b bg-secondary/30 py-24 md:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            북스토리를 선택하는 이유
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            우리는 단순한 서점이 아닙니다. 독자와 저자, 지식과 감성을 연결하는 문화 플랫폼입니다.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card key={index} className="border-border/50 bg-card p-6 transition-all hover:shadow-lg">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
