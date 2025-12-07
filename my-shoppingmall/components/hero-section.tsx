import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b">
      <div className="container mx-auto max-w-7xl px-4 py-24 md:px-6 md:py-32 lg:py-40">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <p className="text-sm font-medium uppercase tracking-wider text-accent">Since 1995</p>
              <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
                책으로 연결되는
                <br />
                <span className="text-primary">지식과 감동의 세계</span>
              </h1>
              <p className="text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
                북스토리는 30년간 독자 여러분과 함께 걸어온 대한민국 대표 온라인 서점입니다. 매일 새로운 이야기를
                전하며, 더 나은 독서 문화를 만들어갑니다.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                회사 소개서 다운로드
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline">
                연혁 보기
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-4">
              <div>
                <div className="text-3xl font-bold text-primary">300만+</div>
                <div className="text-sm text-muted-foreground">보유 도서</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">500만+</div>
                <div className="text-sm text-muted-foreground">회원 수</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">30년</div>
                <div className="text-sm text-muted-foreground">운영 경력</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted">
              <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/cozy-modern-bookstore-interior-with-warm-lighting--pjMYPHVBDVVhES2mf3S46MF5Exxtjj.jpg" alt="북스토리 서점 내부" className="h-full w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-lg bg-accent/20 blur-2xl" />
            <div className="absolute -right-6 -top-6 h-32 w-32 rounded-lg bg-primary/20 blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
