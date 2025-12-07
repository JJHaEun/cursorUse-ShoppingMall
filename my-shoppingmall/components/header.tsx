import { Button } from "@/components/ui/button"
import { BookOpen, Menu } from "lucide-react"
import Link from "next/link"
import { ShoppingBag } from "lucide-react"


export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-2">
          <BookOpen className="h-7 w-7 text-primary" />
          <span className="text-xl font-semibold tracking-tight">북스토리</span>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          <a href="/#about" className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground">
            회사소개
          </a>
          <a href="/#history" className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground">
            연혁
          </a>
          <a href="/#values" className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground">
            핵심가치
          </a>
          <a href="/#contact" className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground">
            문의하기
          </a>
        </nav>

        <div className="flex items-center gap-4">
        <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                <Link href="/books">
                  쇼핑몰 바로가기
                  <ShoppingBag className="ml-2 h-4 w-4" />
                </Link>
              </Button>
          <Button size="icon" variant="ghost" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
