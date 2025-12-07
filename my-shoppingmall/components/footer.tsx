import { BookOpen } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold">북스토리</span>
            </div>
            <p className="mb-4 max-w-sm leading-relaxed text-muted-foreground">
              1995년부터 독자와 함께한 대한민국 대표 온라인 서점
            </p>
            <p className="text-sm text-muted-foreground">© 2025 북스토리. All rights reserved.</p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">회사</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#about" className="hover:text-foreground">
                  회사소개
                </a>
              </li>
              <li>
                <a href="#history" className="hover:text-foreground">
                  연혁
                </a>
              </li>
              <li>
                <a href="#values" className="hover:text-foreground">
                  핵심가치
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-foreground">
                  문의하기
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">고객지원</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground">
                  자주 묻는 질문
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  배송 정보
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  반품/교환
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground">
                  개인정보처리방침
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
