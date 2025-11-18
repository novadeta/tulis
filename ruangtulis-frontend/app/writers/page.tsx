import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { BookOpen, Star, Search, UserPlus } from "lucide-react"
import Header from "../components/header"
import Footer from "../components/footer"

export default function WritersPage() {
  const writers = [
    {
      id: 1,
      name: "Dr. Sarah Wijaya",
      avatar: "/placeholder.svg?height=80&width=80",
      bio: "Pakar teknologi pendidikan dengan pengalaman 15+ tahun. Fokus pada implementasi AI dalam pembelajaran.",
      followers: "2.1K",
      following: "145",
      articles: 45,
      totalLikes: "12.5K",
      specialty: ["Teknologi", "Pendidikan", "AI"],
      isVerified: true,
      recentArticles: [
        "Masa Depan Teknologi AI dalam Pendidikan Indonesia",
        "Transformasi Digital Sekolah Pasca Pandemi",
      ],
    },
    {
      id: 2,
      name: "Andi Pratama",
      avatar: "/placeholder.svg?height=80&width=80",
      bio: "Sejarawan dan budayawan yang aktif mendokumentasikan kearifan lokal Indonesia melalui tulisan.",
      followers: "1.8K",
      following: "89",
      articles: 32,
      totalLikes: "8.9K",
      specialty: ["Budaya", "Sejarah", "Tradisi"],
      isVerified: true,
      recentArticles: ["Pelestarian Budaya Lokal di Era Digital", "Warisan Nenek Moyang dalam Kehidupan Modern"],
    },
    {
      id: 3,
      name: "Maya Sari",
      avatar: "/placeholder.svg?height=80&width=80",
      bio: "Ekonom muda yang concern terhadap pemberdayaan UMKM dan ekonomi kreatif Indonesia.",
      followers: "1.5K",
      following: "203",
      articles: 28,
      totalLikes: "6.7K",
      specialty: ["Ekonomi", "UMKM", "Startup"],
      isVerified: false,
      recentArticles: [
        "Sustainable Tourism: Pariwisata Berkelanjutan Indonesia",
        "Strategi Marketing Digital untuk UMKM",
      ],
    },
    {
      id: 4,
      name: "Prof. Budi Santoso",
      avatar: "/placeholder.svg?height=80&width=80",
      bio: "Profesor pendidikan dengan spesialisasi metodologi pembelajaran inovatif dan kurikulum modern.",
      followers: "3.2K",
      following: "67",
      articles: 52,
      totalLikes: "18.3K",
      specialty: ["Pendidikan", "Kurikulum", "Metodologi"],
      isVerified: true,
      recentArticles: ["Inovasi Pembelajaran Jarak Jauh di Indonesia", "Kurikulum Merdeka: Peluang dan Tantangan"],
    },
    {
      id: 5,
      name: "Tim Kolaborasi RuangTulis",
      avatar: "/placeholder.svg?height=80&width=80",
      bio: "Tim penulis kolaboratif yang terdiri dari berbagai ahli untuk menghasilkan konten berkualitas tinggi.",
      followers: "5.8K",
      following: "0",
      articles: 18,
      totalLikes: "25.1K",
      specialty: ["Kolaboratif", "Multidisiplin", "Research"],
      isVerified: true,
      recentArticles: ["Revitalisasi Ekonomi Kreatif Pasca Pandemi", "Transformasi Digital UMKM Indonesia"],
    },
    {
      id: 6,
      name: "Rini Kusuma",
      avatar: "/placeholder.svg?height=80&width=80",
      bio: "Jurnalis lingkungan yang aktif mengangkat isu-isu sustainability dan perubahan iklim.",
      followers: "1.2K",
      following: "156",
      articles: 24,
      totalLikes: "4.8K",
      specialty: ["Lingkungan", "Sustainability", "Climate"],
      isVerified: false,
      recentArticles: [
        "Dampak Perubahan Iklim terhadap Pertanian Indonesia",
        "Green Technology untuk Masa Depan Berkelanjutan",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Penulis Terbaik</h1>
          <p className="text-gray-600">Temukan dan ikuti penulis favorit Anda</p>
        </div>

        {/* Search */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input placeholder="Cari penulis..." className="pl-10" />
          </div>
        </div>

        {/* Writers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {writers.map((writer) => (
            <Card key={writer.id} className="hover:shadow-lg transition-shadow border-0 shadow-sm">
              <CardHeader className="text-center pb-4">
                <div className="relative inline-block">
                  <Avatar className="h-20 w-20 mx-auto mb-4">
                    <AvatarImage src={writer.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="text-lg">{writer.name[0]}</AvatarFallback>
                  </Avatar>
                  {writer.isVerified && (
                    <div className="absolute -top-1 -right-1 bg-blue-600 text-white rounded-full p-1">
                      <Star className="h-3 w-3" />
                    </div>
                  )}
                </div>

                <CardTitle className="text-lg mb-2">{writer.name}</CardTitle>
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">{writer.bio}</p>

                <div className="flex flex-wrap gap-1 justify-center mb-4">
                  {writer.specialty.map((spec, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {spec}
                    </Badge>
                  ))}
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                  <div>
                    <div className="font-bold text-blue-600">{writer.followers}</div>
                    <div className="text-xs text-gray-500">Pengikut</div>
                  </div>
                  <div>
                    <div className="font-bold text-green-600">{writer.articles}</div>
                    <div className="text-xs text-gray-500">Artikel</div>
                  </div>
                  <div>
                    <div className="font-bold text-purple-600">{writer.totalLikes}</div>
                    <div className="text-xs text-gray-500">Likes</div>
                  </div>
                </div>

                {/* Recent Articles */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Artikel Terbaru:</h4>
                  <ul className="space-y-1">
                    {writer.recentArticles.map((article, index) => (
                      <li key={index} className="text-xs text-gray-600 hover:text-blue-600 cursor-pointer line-clamp-1">
                        • {article}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700">
                    <UserPlus className="h-3 w-3 mr-1" />
                    Ikuti
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    <BookOpen className="h-3 w-3 mr-1" />
                    Lihat Profil
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Muat Lebih Banyak Penulis
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  )
}
