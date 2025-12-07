import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Star, ShoppingCart } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"

// 도서 데이터 타입 정의
interface Book {
  id: number
  title: string
  author: string
  publisher: string
  publishDate: string
  rating: number
  price: number
  discountPrice: number
  discountRate: number
  image: string
  isBestSeller?: boolean
}

// 샘플 도서 데이터
const books: Book[] = [
  { 
    id: 1, 
    title: "해리포터와 마법사의 돌", 
    author: "J.K. 롤링", 
    publisher: "문학수첩",
    publishDate: "2023.01.15",
    rating: 4.8,
    price: 18000,
    discountPrice: 16200,
    discountRate: 10,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
    isBestSeller: true
  },
  { 
    id: 2, 
    title: "1984", 
    author: "조지 오웰", 
    publisher: "민음사",
    publishDate: "2022.11.20",
    rating: 4.9,
    price: 15000,
    discountPrice: 13500,
    discountRate: 10,
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop",
    isBestSeller: true
  },
  { 
    id: 3, 
    title: "노인과 바다", 
    author: "어니스트 헤밍웨이", 
    publisher: "민음사",
    publishDate: "2023.03.10",
    rating: 4.6,
    price: 12000,
    discountPrice: 10800,
    discountRate: 10,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop"
  },
  { 
    id: 4, 
    title: "위대한 개츠비", 
    author: "F. 스콧 피츠제럴드", 
    publisher: "민음사",
    publishDate: "2022.09.25",
    rating: 4.7,
    price: 14000,
    discountPrice: 12600,
    discountRate: 10,
    image: "https://images.unsplash.com/photo-1512820790803-83ca750da415?w=400&h=600&fit=crop"
  },
  { 
    id: 5, 
    title: "토지", 
    author: "박경리", 
    publisher: "마로니에북스",
    publishDate: "2023.05.01",
    rating: 4.8,
    price: 25000,
    discountPrice: 22500,
    discountRate: 10,
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop",
    isBestSeller: true
  },
  { 
    id: 6, 
    title: "무정", 
    author: "이광수", 
    publisher: "문학과지성사",
    publishDate: "2022.12.15",
    rating: 4.5,
    price: 16000,
    discountPrice: 14400,
    discountRate: 10,
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&h=600&fit=crop"
  },
]

// 별점 표시 컴포넌트
function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 >= 0.5

  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => {
        if (i < fullStars) {
          return <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
        } else if (i === fullStars && hasHalfStar) {
          return <Star key={i} className="h-3.5 w-3.5 fill-yellow-400/50 text-yellow-400" />
        } else {
          return <Star key={i} className="h-3.5 w-3.5 text-gray-300" />
        }
      })}
      <span className="ml-1 text-xs text-muted-foreground">{rating}</span>
    </div>
  )
}

// 도서 카드 컴포넌트
function BookCard({ book }: { book: Book }) {
  return (
    <div className="group relative bg-white border border-gray-200 rounded-sm overflow-hidden transition-all hover:shadow-lg hover:border-primary/20">
      {/* 베스트셀러 뱃지 */}
      {book.isBestSeller && (
        <div className="absolute top-2 left-2 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
          베스트
        </div>
      )}
      
      {/* 도서 이미지 */}
      <div className="aspect-[3/4] relative w-full bg-gray-100 overflow-hidden">
        <Image
          src={book.image}
          alt={book.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      
      {/* 도서 정보 */}
      <div className="p-4 space-y-3">
        {/* 제목 */}
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 leading-snug min-h-[2.5rem]">
          {book.title}
        </h3>
        
        {/* 작가, 출판사, 발행일 */}
        <div className="space-y-1 text-xs text-gray-600">
          <p className="line-clamp-1">{book.author}</p>
          <p className="line-clamp-1">{book.publisher} · {book.publishDate}</p>
        </div>
        
        {/* 별점 */}
        <StarRating rating={book.rating} />
        
        {/* 가격 정보 */}
        <div className="pt-2 border-t border-gray-100 space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-gray-900">
              {book.discountPrice.toLocaleString()}원
            </span>
            {book.discountRate > 0 && (
              <span className="text-xs text-red-600 font-semibold">
                {book.discountRate}%
              </span>
            )}
          </div>
          {book.discountPrice < book.price && (
            <p className="text-xs text-gray-400 line-through">
              {book.price.toLocaleString()}원
            </p>
          )}
        </div>
        
        {/* 장바구니 버튼 */}
        <Button 
          size="sm" 
          className="w-full bg-primary hover:bg-primary/90 text-white text-sm"
        >
          <ShoppingCart className="h-4 w-4 mr-1" />
          장바구니
        </Button>
      </div>
    </div>
  )
}

export default function BooksPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto max-w-7xl px-4 py-8 md:px-6">
        {/* 페이지 헤더 */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">도서</h1>
          <p className="text-sm text-gray-600">총 {books.length}권의 도서</p>
        </div>

        {/* 도서 그리드 */}
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}

