import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Mail } from "lucide-react"

export function CTASection() {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <Card className="border-border/50 bg-primary/5 p-8 md:p-12">
          <div className="text-center">
            <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Mail className="h-8 w-8 text-primary" />
            </div>
            <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight md:text-4xl">북스토리와 함께하세요</h2>
            <p className="mb-8 text-pretty text-lg leading-relaxed text-muted-foreground">
              제휴 문의, 입점 문의, 기타 궁금한 사항이 있으시다면 언제든 연락주세요.
            </p>

            <div className="mx-auto flex max-w-md flex-col gap-4 sm:flex-row">
              <Input type="email" placeholder="이메일 주소를 입력하세요" className="flex-1" />
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                문의하기
              </Button>
            </div>

            <div className="mt-8 grid gap-6 text-left md:grid-cols-2">
              <div>
                <div className="mb-2 text-sm font-medium text-muted-foreground">대표 전화</div>
                <div className="text-lg font-semibold">1588-1234</div>
              </div>
              <div>
                <div className="mb-2 text-sm font-medium text-muted-foreground">이메일</div>
                <div className="text-lg font-semibold">contact@bookstory.kr</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
