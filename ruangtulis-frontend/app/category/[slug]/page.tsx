"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Clock, Star, MessageSquare, Users, TrendingUp, BookOpen, Filter } from "lucide-react"
import Link from "next/link"
import Header from "../../components/header"
import Footer from "../../components/footer"

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState("latest")
  const [timeFilter, setTimeFilter] = useState("all")

  // Category mapping
  const categoryMap: { [key: string]: string } = {
    teknologi: "Teknologi",
    pendidikan: "Pendidikan",
    ekonomi: "Ekonomi",
    budaya: "Budaya",
    lingkungan: "Lingkungan",
    kesehatan: "Kesehatan",
    politik: "Politik",
    olahraga: "Olahraga",
    seni: "Seni",
  }

  const categoryName = categoryMap[params.slug] || "Kategori"

  // Mock category data
  const categoryInfo = {
    name: categoryName,
    description: getCategoryDescription(categoryName),
    articleCount: 156,
    followerCount: 2340,
    isFollowing: false,
    trending: true,
  }

  function getCategoryDescription(category: string): string {
    const descriptions: { [key: string]: string } = {
      Teknologi: "Eksplorasi terbaru dalam dunia teknologi, AI, programming, dan inovasi digital",
      Pendidikan: "Diskusi mendalam tentang metodologi pembelajaran, kurikulum, dan masa depan pendidikan",
      Ekonomi: "Analisis ekonomi, bisnis, startup, dan tren pasar terkini",
      Budaya: "Kekayaan budaya Indonesia, tradisi, seni, dan warisan leluhur",
      Lingkungan: "Isu lingkungan, sustainability, dan upaya pelestarian alam",
      Kesehatan: "Tips kesehatan, medical insights, dan gaya hidup sehat",
      Politik: "Analisis politik, kebijakan publik, dan dinamika pemerintahan",
      Olahraga: "Dunia olahraga, prestasi atlet, dan budaya kompetisi",
      Seni: "Karya seni, kreativitas, dan ekspresi artistik",
    }
    return descriptions[category] || "Kumpulan artikel berkualitas dalam kategori ini"
  }

  // Mock articles data
  const articles = [
    {
      id: 1,
      title: "Masa Depan Teknologi AI dalam Pendidikan Indonesia",
      excerpt:
        "Bagaimana kecerdasan buatan dapat mengubah lanskap pendidikan di Indonesia dan tantangan yang harus dihadapi...",
      author: "Dr. Sarah Wijaya",
      authorId: "sarah-wijaya",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      publishedAt: "2 hari lalu",
      readTime: "8 menit",
      likes: 124,
      comments: 23,
      views: 1250,
      isCollaborative: false,
      isTrending: true,
    },
    {
      id: 2,
      title: "Implementasi AI dalam Sistem Pembelajaran Adaptif",
      excerpt:
        "Studi kasus implementasi kecerdasan buatan untuk menciptakan sistem pembelajaran yang dapat beradaptasi...",
      author: "Prof. Budi Santoso",
      authorId: "budi-santoso",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      publishedAt: "1 minggu lalu",
      readTime: "12 menit",
      likes: 89,
      comments: 15,
      views: 890,
      isCollaborative: true,
      isTrending: false,
    },
    {
      id: 3,
      title: "Blockchain dalam Pendidikan: Revolusi Sertifikasi Digital",
      excerpt:
        "Bagaimana teknologi blockchain dapat mengubah cara kita memverifikasi dan menyimpan kredensial pendidikan...",
      author: "Maya Sari",
      authorId: "maya-sari",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      publishedAt: "2 minggu lalu",
      readTime: "10 menit",
      likes: 156,
      comments: 31,
      views: 2100,
      isCollaborative: false,
      isTrending: true,
    },
    {
      id: 4,
      title: "IoT dan Smart Campus: Masa Depan Infrastruktur Pendidikan",
      excerpt: "Penerapan Internet of Things dalam menciptakan kampus pintar yang efisien dan responsif...",
      author: "Andi Pratama",
      authorId: "andi-pratama",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      publishedAt: "3 minggu lalu",
      readTime: "9 menit",
      likes: 78,
      comments: 19,
      views: 650,
      isCollaborative: false,
      isTrending: false,
    },
  ]

  // Mock related categories
  const relatedCategories = [
    { name: "Pendidikan", slug: "pendidikan", count: 234 },
    { name: "AI & Machine Learning", slug: "ai-ml", count: 89 },
    { name: "Digital Innovation", slug: "digital-innovation", count: 156 },
    { name: "Future Tech", slug: "future-tech", count: 67 },
  ]

  // Mock top contributors
  const topContributors = [
    {
      id: "sarah-wijaya",
      name: "Dr. Sarah Wijaya",
      avatar: "/placeholder.svg?height=50&width=50",
      articles: 12,
      followers: "2.1K",
    },
    {
      id: "budi-santoso",
      name: "Prof. Budi Santoso",
      avatar: "/placeholder.svg?height=50&width=50",
      articles: 8,
      followers: "3.2K",
    },
    {
      id: "maya-sari",
      name: "Maya Sari",
      avatar: "/placeholder.svg?height=50&width=50",
      articles: 6,
      followers: "1.5K",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Category Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <BookOpen className="h-8 w-8 text-blue-600" />
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">{categoryInfo.name}</h1>
              {categoryInfo.trending && (
                <Badge className="bg-orange-100 text-orange-800 border-orange-200">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Trending
                </Badge>
              )}
            </div>

            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 max-w-3xl">{categoryInfo.description}</p>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6 text-sm text-gray-500">
                <span>{categoryInfo.articleCount} artikel</span>
                <span>{categoryInfo.followerCount.toLocaleString()} pengikut</span>
              </div>

              <Button className="bg-blue-600 hover:bg-blue-700">
                {categoryInfo.isFollowing ? "Berhenti Mengikuti" : "Ikuti Kategori"}
              </Button>
            </div>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Filters */}
              <Card className="border-0 shadow-sm dark:bg-slate-800 mb-6">
                <CardContent className="p-4">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        placeholder={`Cari dalam ${categoryInfo.name}...`}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>

                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Urutkan" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="latest">Terbaru</SelectItem>
                        <SelectItem value="popular">Terpopuler</SelectItem>
                        <SelectItem value="trending">Trending</SelectItem>
                        <SelectItem value="most-liked">Paling Disukai</SelectItem>
                      </SelectContent>
                    </Select>

                    <Select value={timeFilter} onValueChange={setTimeFilter}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Waktu" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Semua Waktu</SelectItem>
                        <SelectItem value="today">Hari Ini</SelectItem>
                        <SelectItem value="week">Minggu Ini</SelectItem>
                        <SelectItem value="month">Bulan Ini</SelectItem>
                      </SelectContent>
                    </Select>

                    <Button variant="outline">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Articles List */}
              <div className="space-y-6">
                {articles.map((article) => (
                  <Card
                    key={article.id}
                    className="border-0 shadow-sm dark:bg-slate-800 hover:shadow-md transition-shadow"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-3">
                            {article.isCollaborative && (
                              <Badge variant="outline" className="text-blue-600 border-blue-600">
                                <Users className="h-3 w-3 mr-1" />
                                Kolaboratif
                              </Badge>
                            )}
                            {article.isTrending && (
                              <Badge variant="outline" className="text-orange-600 border-orange-600">
                                <TrendingUp className="h-3 w-3 mr-1" />
                                Trending
                              </Badge>
                            )}
                          </div>

                          <h3 className="text-xl font-semibold mb-2 dark:text-white">
                            <Link href={`/articles/${article.id}`} className="hover:text-blue-600">
                              {article.title}
                            </Link>
                          </h3>

                          <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">{article.excerpt}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <Link
                          href={`/profile/${article.authorId}`}
                          className="flex items-center space-x-3 hover:opacity-80"
                        >
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={article.authorAvatar || "/placeholder.svg"} />
                            <AvatarFallback>{article.author[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-sm dark:text-white">{article.author}</p>
                            <p className="text-xs text-gray-500">{article.publishedAt}</p>
                          </div>
                        </Link>

                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="flex items-center">
                            <Clock className="h-3 w-3 mr-1" />
                            {article.readTime}
                          </span>
                          <span className="flex items-center">
                            <Star className="h-3 w-3 mr-1" />
                            {article.likes}
                          </span>
                          <span className="flex items-center">
                            <MessageSquare className="h-3 w-3 mr-1" />
                            {article.comments}
                          </span>
                          <span className="text-xs">{article.views} views</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Load More */}
              <div className="text-center mt-8">
                <Button variant="outline" size="lg">
                  Muat Lebih Banyak
                </Button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Top Contributors */}
              <Card className="border-0 shadow-sm dark:bg-slate-800">
                <CardHeader>
                  <CardTitle className="text-lg dark:text-white">Kontributor Teratas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {topContributors.map((contributor, index) => (
                    <div key={contributor.id} className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-sm font-semibold text-blue-600 dark:text-blue-400">
                        {index + 1}
                      </div>
                      <Link
                        href={`/profile/${contributor.id}`}
                        className="flex items-center space-x-3 flex-1 hover:opacity-80"
                      >
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={contributor.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{contributor.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="font-medium text-sm dark:text-white">{contributor.name}</p>
                          <p className="text-xs text-gray-500">
                            {contributor.articles} artikel • {contributor.followers} pengikut
                          </p>
                        </div>
                      </Link>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Related Categories */}
              <Card className="border-0 shadow-sm dark:bg-slate-800">
                <CardHeader>
                  <CardTitle className="text-lg dark:text-white">Kategori Terkait</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {relatedCategories.map((category, index) => (
                    <Link
                      key={index}
                      href={`/category/${category.slug}`}
                      className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-700 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-600 transition-colors"
                    >
                      <span className="font-medium text-sm dark:text-white">{category.name}</span>
                      <Badge variant="secondary" className="text-xs">
                        {category.count}
                      </Badge>
                    </Link>
                  ))}
                </CardContent>
              </Card>

              {/* Category Stats */}
              <Card className="border-0 shadow-sm dark:bg-slate-800">
                <CardHeader>
                  <CardTitle className="text-lg dark:text-white">Statistik Kategori</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Artikel bulan ini</span>
                    <span className="font-semibold dark:text-white">24</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Penulis aktif</span>
                    <span className="font-semibold dark:text-white">156</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total views</span>
                    <span className="font-semibold dark:text-white">125K</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Pertumbuhan</span>
                    <span className="font-semibold text-green-600">+23%</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
