import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { BookOpen, Users, MessageSquare, Star, TrendingUp, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"
import Header from "./components/header"
import Footer from "./components/footer"

export default function HomePage() {
  const featuredArticles = [
    {
      id: 1,
      title: "Masa Depan Teknologi AI dalam Pendidikan Indonesia",
      excerpt:
        "Bagaimana kecerdasan buatan dapat mengubah lanskap pendidikan di Indonesia dan tantangan yang harus dihadapi...",
      author: "Dr. Sarah Wijaya",
      authorId: "sarah-wijaya",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      category: "Teknologi",
      readTime: "8 menit",
      likes: 124,
      comments: 23,
      isCollaborative: false,
      publishedAt: "2 hari lalu",
    },
    {
      id: 2,
      title: "Revitalisasi Ekonomi Kreatif Pasca Pandemi",
      excerpt: "Strategi pemulihan dan pengembangan sektor ekonomi kreatif Indonesia di era new normal...",
      author: "Tim Kolaborasi RuangTulis",
      authorId: "tim-kolaborasi",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      category: "Ekonomi",
      readTime: "12 menit",
      likes: 89,
      comments: 45,
      isCollaborative: true,
      publishedAt: "1 hari lalu",
    },
    {
      id: 3,
      title: "Pelestarian Budaya Lokal di Era Digital",
      excerpt: "Upaya melestarikan kearifan lokal melalui platform digital dan media sosial...",
      author: "Andi Pratama",
      authorId: "andi-pratama",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      category: "Budaya",
      readTime: "6 menit",
      likes: 156,
      comments: 31,
      isCollaborative: false,
      publishedAt: "3 hari lalu",
    },
  ]

  const topWriters = [
    {
      id: "sarah-wijaya",
      name: "Dr. Sarah Wijaya",
      avatar: "/placeholder.svg?height=60&width=60",
      followers: "2.1K",
      articles: 45,
      specialty: "Teknologi & Pendidikan",
    },
    {
      id: "andi-pratama",
      name: "Andi Pratama",
      avatar: "/placeholder.svg?height=60&width=60",
      followers: "1.8K",
      articles: 32,
      specialty: "Budaya & Sejarah",
    },
    {
      id: "maya-sari",
      name: "Maya Sari",
      avatar: "/placeholder.svg?height=60&width=60",
      followers: "1.5K",
      articles: 28,
      specialty: "Ekonomi & Bisnis",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      <Header />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Ruang Berekspresi
            <span className="text-blue-600"> Tanpa Batas</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
            Platform penulisan digital yang menghubungkan penulis dan pembaca dalam komunitas literasi yang inklusif.
            Tulis, bagikan, dan kembangkan ide bersama.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700" asChild>
              <Link href="/write">
                <BookOpen className="mr-2 h-5 w-5" />
                Mulai Menulis
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/articles">
                <Users className="mr-2 h-5 w-5" />
                Jelajahi Artikel
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 dark:text-white">Mengapa RuangTulis?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="text-center border-0 shadow-lg dark:bg-slate-800">
            <CardHeader>
              <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <CardTitle className="dark:text-white">Kolaborasi Terbuka</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300">
                Tulis artikel bersama seperti Wikipedia. Berbagi pengetahuan dan perspektif untuk hasil yang lebih kaya.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center border-0 shadow-lg dark:bg-slate-800">
            <CardHeader>
              <MessageSquare className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <CardTitle className="dark:text-white">Diskusi Bermakna</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300">
                Sistem komentar terbuka yang mendorong diskusi konstruktif dan pertukaran ide yang sehat.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center border-0 shadow-lg dark:bg-slate-800">
            <CardHeader>
              <Star className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <CardTitle className="dark:text-white">Bebas Iklan</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300">
                Fokus penuh pada konten berkualitas tanpa gangguan iklan. Pengalaman membaca yang nyaman dan bermakna.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold dark:text-white">Artikel Pilihan</h2>
          <Button variant="outline" asChild>
            <Link href="/articles">
              Lihat Semua
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredArticles.map((article) => (
            <Card key={article.id} className="hover:shadow-lg transition-shadow border-0 shadow-md dark:bg-slate-800">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">{article.category}</Badge>
                  {article.isCollaborative && (
                    <Badge variant="outline" className="text-blue-600 border-blue-600">
                      <Users className="h-3 w-3 mr-1" />
                      Kolaboratif
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-lg leading-tight hover:text-blue-600 cursor-pointer dark:text-white">
                  <Link href={`/articles/${article.id}`}>{article.title}</Link>
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">{article.excerpt}</p>

                <div className="flex items-center justify-between">
                  <Link href={`/profile/${article.authorId}`} className="flex items-center space-x-2 hover:opacity-80">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src={article.authorAvatar || "/placeholder.svg"} />
                      <AvatarFallback>{article.author[0]}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm text-gray-600 dark:text-gray-300">{article.author}</span>
                  </Link>
                  <div className="flex items-center space-x-3 text-sm text-gray-500">
                    <span className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {article.readTime}
                    </span>
                    <span className="flex items-center">
                      <Star className="h-3 w-3 mr-1" />
                      {article.likes}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Top Writers */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-white/50 dark:bg-slate-800/50 rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-center mb-12 dark:text-white">Penulis Terpopuler</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {topWriters.map((writer) => (
              <Card
                key={writer.id}
                className="text-center border-0 shadow-md hover:shadow-lg transition-shadow dark:bg-slate-800"
              >
                <CardHeader>
                  <Link href={`/profile/${writer.id}`}>
                    <Avatar className="h-16 w-16 mx-auto mb-4 hover:scale-105 transition-transform">
                      <AvatarImage src={writer.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{writer.name[0]}</AvatarFallback>
                    </Avatar>
                  </Link>
                  <CardTitle className="text-lg dark:text-white">
                    <Link href={`/profile/${writer.id}`} className="hover:text-blue-600">
                      {writer.name}
                    </Link>
                  </CardTitle>
                  <CardDescription>{writer.specialty}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-center space-x-6 mb-4">
                    <div className="text-center">
                      <div className="font-bold text-blue-600">{writer.followers}</div>
                      <div className="text-sm text-gray-500">Pengikut</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-green-600">{writer.articles}</div>
                      <div className="text-sm text-gray-500">Artikel</div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    Ikuti Penulis
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 dark:text-white">Siap Berbagi Cerita Anda?</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Bergabunglah dengan komunitas penulis dan pembaca yang peduli pada literasi berkualitas.
          </p>
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700" asChild>
            <Link href="/auth/register">
              <TrendingUp className="mr-2 h-5 w-5" />
              Daftar Sekarang
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
