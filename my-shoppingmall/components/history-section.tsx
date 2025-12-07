import { Card } from "@/components/ui/card"

export function HistorySection() {
  const milestones = [
    {
      year: "1995",
      title: "북스토리 설립",
      description: "온라인 서점의 새로운 시대를 열다",
    },
    {
      year: "2003",
      title: "회원 100만 돌파",
      description: "대한민국 대표 온라인 서점으로 자리매김",
    },
    {
      year: "2010",
      title: "모바일 앱 출시",
      description: "언제 어디서나 책을 만나는 경험",
    },
    {
      year: "2018",
      title: "독립서점 파트너십",
      description: "전국 독립서점과의 상생 플랫폼 구축",
    },
    {
      year: "2023",
      title: "AI 추천 시스템 도입",
      description: "개인 맞춤형 도서 추천 서비스",
    },
    {
      year: "2025",
      title: "회원 500만 달성",
      description: "더 큰 독서 문화를 향한 새로운 도약",
    },
  ]

  return (
    <section id="history" className="py-24 md:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            북스토리의 여정
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            1995년부터 지금까지, 독자 여러분과 함께한 30년의 역사를 소개합니다.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 h-full w-px bg-border md:left-1/2" />

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`relative flex items-center gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 h-4 w-4 rounded-full border-4 border-background bg-primary md:left-1/2 md:-translate-x-1/2" />

                {/* Content */}
                <div className="ml-20 w-full md:ml-0 md:w-[calc(50%-2rem)]">
                  <Card className="border-border/50 bg-card p-6 transition-all hover:shadow-lg">
                    <div className="mb-2 text-2xl font-bold text-accent">{milestone.year}</div>
                    <h3 className="mb-2 text-xl font-semibold">{milestone.title}</h3>
                    <p className="leading-relaxed text-muted-foreground">{milestone.description}</p>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
