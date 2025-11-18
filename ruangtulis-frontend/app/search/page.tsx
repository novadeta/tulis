"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Clock, Star, MessageSquare, Users, Filter, TrendingUp } from "lucide-react"
import Link from "next/link"
import Header from "../components/header"
import Footer from "../components/footer"

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("articles")
  const [sortBy, setSortBy] = useState("relevance")
  const [timeFilter, setTimeFilter] = useState("all")

  // Mock search results
  const searchResults = {
    articles: [
      {
        id: 1,
        title: "Masa Depan Teknologi AI dalam Pendidikan Indonesia",
        excerpt:
          "Bagaimana kecerdasan buatan dapat mengubah lanskap pendidikan di Indonesia dan tantangan yang harus dihadapi...",
        author: "Dr. Sarah Wijaya",
        authorId: "sarah-wijaya",
        authorAvatar: "/placeholder.svg?height=40&width=40",
        category: "Teknologi",
        publishedAt: "2 hari lalu",
        readTime: "8 menit",
        likes: 124,
        comments: 23,
        views: 1250,
        isCollaborative: false,
      },
      {
        id: 2,
        title: "Implementasi AI dalam Sistem Pembelajaran Adaptif",
        excerpt:
          "Studi kasus implementasi kecerdasan buatan untuk menciptakan sistem pembelajaran yang dapat beradaptasi...",
        author: "Prof. Budi Santoso",
        authorId: "budi-santoso",
        authorAvatar: "/placeholder.svg?height=40&width=40",
        category: "Pendidikan",
        publishedAt: "1 minggu lalu",
        readTime: "12 menit",
        likes: 89,
        comments: 15,
        views: 890,
        isCollaborative: true,
      },
      {
        id: 3,
        title: "AI Ethics: Tantangan Etika dalam Pengembangan Kecerdasan Buatan",
        excerpt:
          "Pembahasan mendalam tentang aspek etika yang perlu dipertimbangkan dalam pengembangan teknologi AI...",
        author: "Maya Sari",
        authorId: "maya-sari",
        authorAvatar: "/placeholder.svg?height=40&width=40",
        category: "Teknologi",
        publishedAt: "2 minggu lalu",
        readTime: "10 menit",
        likes: 156,
        comments: 31,
        views: 2100,
        isCollaborative: false,
      },
    ],
    users: [
      {
        id: "sarah-wijaya",
        name: "Dr. Sarah Wijaya",
        username: "@sarahwijaya",
        avatar: "/placeholder.svg?height=60&width=60",
        bio: "Pakar teknologi pendidikan dengan pengalaman 15+ tahun. Fokus pada implementasi AI dalam pembelajaran.",
        followers: "2.1K",
        articles: 45,
        isVerified: true,
        specialties: ["Teknologi", "Pendidikan", "AI"],
      },
      {
        id: "budi-santoso",
        name: "Prof. Budi Santoso",
        username: "@budisantoso",
        avatar: "/placeholder.svg?height=60&width=60",
        bio: "Profesor pendidikan dengan spesialisasi metodologi pembelajaran inovatif dan kurikulum modern.",
        followers: "3.2K",
        articles: 52,
        isVerified: true,
        specialties: ["Pendidikan", "Kurikulum", "Metodologi"],
      },
    ],
    tags: [
      { name: "AI", count: 156, trending: true },
      { name: "Pendidikan", count: 234, trending: false },
      { name: "Teknologi", count: 189, trending: true },
      { name: "Machine Learning", count: 78, trending: false },
      { name: "Digital Learning", count: 92, trending: true },
    ],
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Implement search logic
    console.log("Searching for:", searchQuery)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Search Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Pencarian</h1>

            {/* Search Form */}
            <form onSubmit={handleSearch} className="mb-6">
              <div className="relative max-w-2xl">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Cari artikel, penulis, atau topik..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-12 text-lg"
                />
                <Button type="submit" className="absolute right-2 top-1/2 transform -translate-y-1/2">
                  Cari
                </Button>
              </div>
            </form>

            {/* Search Filters */}
            <div className="flex flex-wrap items-center gap-4">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Urutkan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relevance">Relevansi</SelectItem>
                  <SelectItem value="newest">Terbaru</SelectItem>
                  <SelectItem value="oldest">Terlama</SelectItem>
                  <SelectItem value="popular">Terpopuler</SelectItem>
                  <SelectItem value="trending">Trending</SelectItem>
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
                  <SelectItem value="year">Tahun Ini</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filter Lanjutan
              </Button>
            </div>
          </div>

          {/* Search Results */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="articles">Artikel ({searchResults.articles.length})</TabsTrigger>
              <TabsTrigger value="users">Penulis ({searchResults.users.length})</TabsTrigger>
              <TabsTrigger value="tags">Tags ({searchResults.tags.length})</TabsTrigger>
              <TabsTrigger value="collaborative">Kolaboratif</TabsTrigger>
            </TabsList>

            {/* Articles Tab */}
            <TabsContent value="articles" className="space-y-6">
              {searchResults.articles.map((article) => (
                <Card
                  key={article.id}
                  className="border-0 shadow-sm dark:bg-slate-800 hover:shadow-md transition-shadow"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge variant="secondary">{article.category}</Badge>
                          {article.isCollaborative && (
                            <Badge variant="outline" className="text-blue-600 border-blue-600">
                              <Users className="h-3 w-3 mr-1" />
                              Kolaboratif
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
            </TabsContent>

            {/* Users Tab */}
            <TabsContent value="users" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {searchResults.users.map((user) => (
                  <Card
                    key={user.id}
                    className="border-0 shadow-sm dark:bg-slate-800 hover:shadow-md transition-shadow"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <Link href={`/profile/${user.id}`}>
                          <Avatar className="h-16 w-16 hover:scale-105 transition-transform">
                            <AvatarImage src={user.avatar || "/placeholder.svg"} />
                            <AvatarFallback className="text-lg">{user.name[0]}</AvatarFallback>
                          </Avatar>
                        </Link>

                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <Link
                              href={`/profile/${user.id}`}
                              className="font-semibold text-lg dark:text-white hover:text-blue-600"
                            >
                              {user.name}
                            </Link>
                            {user.isVerified && <Star className="h-4 w-4 text-blue-600" />}
                          </div>

                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{user.username}</p>
                          <p className="text-sm text-gray-700 dark:text-gray-300 mb-3 line-clamp-2">{user.bio}</p>

                          <div className="flex flex-wrap gap-1 mb-3">
                            {user.specialties.map((specialty, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {specialty}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex space-x-4 text-sm text-gray-500">
                              <span>{user.followers} pengikut</span>
                              <span>{user.articles} artikel</span>
                            </div>
                            <Button size="sm" variant="outline">
                              Ikuti
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Tags Tab */}
            <TabsContent value="tags" className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {searchResults.tags.map((tag, index) => (
                  <Card
                    key={index}
                    className="border-0 shadow-sm dark:bg-slate-800 hover:shadow-md transition-shadow cursor-pointer"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center space-x-2">
                            <h3 className="font-semibold dark:text-white">#{tag.name}</h3>
                            {tag.trending && <TrendingUp className="h-4 w-4 text-orange-500" />}
                          </div>
                          <p className="text-sm text-gray-500">{tag.count} artikel</p>
                        </div>
                        <Button variant="outline" size="sm">
                          Ikuti
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Collaborative Tab */}
            <TabsContent value="collaborative" className="space-y-6">
              <Card className="border-0 shadow-sm dark:bg-slate-800">
                <CardContent className="p-8 text-center">
                  <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Proyek Kolaboratif</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Temukan proyek kolaboratif yang sedang mencari kontributor
                  </p>
                  <Button asChild>
                    <Link href="/collaborative">Jelajahi Proyek</Link>
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </div>
  )
}
