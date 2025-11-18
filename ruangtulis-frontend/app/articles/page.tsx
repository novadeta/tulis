"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Clock, Star, MessageSquare, Users, TrendingUp } from "lucide-react"
import Header from "../components/header"
import Footer from "../components/footer"

export default function ArticlesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("latest")

  const articles = [
    {
      id: 1,
      title: "Masa Depan Teknologi AI dalam Pendidikan Indonesia",
      excerpt:
        "Bagaimana kecerdasan buatan dapat mengubah lanskap pendidikan di Indonesia dan tantangan yang harus dihadapi dalam implementasinya...",
      author: "Dr. Sarah Wijaya",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      category: "Teknologi",
      readTime: "8 menit",
      publishedAt: "2 hari lalu",
      likes: 124,
      comments: 23,
      views: 1250,
      isCollaborative: false,
      isTrending: true,
    },
    {
      id: 2,
      title: "Revitalisasi Ekonomi Kreatif Pasca Pandemi",
      excerpt:
        "Strategi pemulihan dan pengembangan sektor ekonomi kreatif Indonesia di era new normal dengan fokus pada digitalisasi...",
      author: "Tim Kolaborasi RuangTulis",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      category: "Ekonomi",
      readTime: "12 menit",
      publishedAt: "1 hari lalu",
      likes: 89,
      comments: 45,
      views: 890,
      isCollaborative: true,
      isTrending: false,
    },
    {
      id: 3,
      title: "Pelestarian Budaya Lokal di Era Digital",
      excerpt:
        "Upaya melestarikan kearifan lokal melalui platform digital dan media sosial sebagai jembatan generasi...",
      author: "Andi Pratama",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      category: "Budaya",
      readTime: "6 menit",
      publishedAt: "3 hari lalu",
      likes: 156,
      comments: 31,
      views: 2100,
      isCollaborative: false,
      isTrending: true,
    },
    {
      id: 4,
      title: "Inovasi Pembelajaran Jarak Jauh di Indonesia",
      excerpt:
        "Pengalaman dan pembelajaran dari implementasi PJJ selama pandemi serta strategi pengembangan ke depan...",
      author: "Prof. Budi Santoso",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      category: "Pendidikan",
      readTime: "10 menit",
      publishedAt: "4 hari lalu",
      likes: 78,
      comments: 19,
      views: 650,
      isCollaborative: false,
      isTrending: false,
    },
    {
      id: 5,
      title: "Sustainable Tourism: Pariwisata Berkelanjutan Indonesia",
      excerpt:
        "Konsep dan implementasi pariwisata berkelanjutan untuk menjaga kelestarian alam dan budaya Indonesia...",
      author: "Maya Sari",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      category: "Lingkungan",
      readTime: "9 menit",
      publishedAt: "5 hari lalu",
      likes: 92,
      comments: 27,
      views: 1100,
      isCollaborative: false,
      isTrending: false,
    },
    {
      id: 6,
      title: "Transformasi Digital UMKM Indonesia",
      excerpt:
        "Panduan praktis untuk UMKM dalam mengadopsi teknologi digital dan meningkatkan daya saing di pasar global...",
      author: "Tim Kolaborasi Ekonomi",
      authorAvatar: "/placeholder.svg?height=40&width=40",
      category: "Ekonomi",
      readTime: "15 menit",
      publishedAt: "1 minggu lalu",
      likes: 203,
      comments: 67,
      views: 3200,
      isCollaborative: true,
      isTrending: true,
    },
  ]

  const categories = [
    { value: "all", label: "Semua Kategori" },
    { value: "teknologi", label: "Teknologi" },
    { value: "ekonomi", label: "Ekonomi" },
    { value: "budaya", label: "Budaya" },
    { value: "pendidikan", label: "Pendidikan" },
    { value: "lingkungan", label: "Lingkungan" },
  ]

  const sortOptions = [
    { value: "latest", label: "Terbaru" },
    { value: "popular", label: "Terpopuler" },
    { value: "trending", label: "Trending" },
    { value: "most-liked", label: "Paling Disukai" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Jelajahi Artikel</h1>
          <p className="text-gray-600">Temukan artikel menarik dari berbagai penulis dan topik</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Cari artikel..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Kategori" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger>
                <SelectValue placeholder="Urutkan" />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {articles.map((article) => (
            <Card key={article.id} className="hover:shadow-lg transition-shadow border-0 shadow-sm">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary">{article.category}</Badge>
                  </div>
                </div>

                <CardTitle className="text-xl leading-tight hover:text-blue-600 cursor-pointer mb-2">
                  {article.title}
                </CardTitle>

                <p className="text-gray-600 text-sm line-clamp-2 mb-4">{article.excerpt}</p>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={article.authorAvatar || "/placeholder.svg"} />
                      <AvatarFallback>{article.author[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="text-sm font-medium text-gray-900">{article.author}</div>
                      <div className="text-xs text-gray-500">{article.publishedAt}</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-4">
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
                  </div>
                  <span className="text-xs">{article.views} views</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Muat Lebih Banyak
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  )
}
