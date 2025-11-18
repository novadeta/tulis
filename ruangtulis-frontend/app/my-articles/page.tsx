"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  MoreHorizontal,
  Search,
  Plus,
  Edit,
  Eye,
  Trash2,
  Share2,
  Heart,
  MessageSquare,
  Clock,
  Filter,
  BarChart3,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"
import Header from "../components/header"
import Footer from "../components/footer"

export default function MyArticlesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [sortBy, setSortBy] = useState("newest")
  const [activeTab, setActiveTab] = useState("all")

  // Mock articles data
  const articles = [
    {
      id: 1,
      title: "Masa Depan Teknologi AI dalam Pendidikan Indonesia",
      excerpt:
        "Bagaimana kecerdasan buatan dapat mengubah lanskap pendidikan di Indonesia dan tantangan yang harus dihadapi...",
      status: "published",
      category: "Teknologi",
      publishedAt: "2024-12-13",
      lastEdited: "2024-12-13",
      readTime: "8 menit",
      views: 1250,
      likes: 124,
      comments: 23,
      isCollaborative: false,
      collaborators: [],
    },
    {
      id: 2,
      title: "Transformasi Digital Sekolah Pasca Pandemi",
      excerpt: "Pembelajaran dari implementasi teknologi selama pandemi dan strategi pengembangan ke depan...",
      status: "published",
      category: "Pendidikan",
      publishedAt: "2024-12-06",
      lastEdited: "2024-12-07",
      readTime: "10 menit",
      views: 890,
      likes: 89,
      comments: 15,
      isCollaborative: false,
      collaborators: [],
    },
    {
      id: 3,
      title: "Panduan Implementasi Learning Management System",
      excerpt: "Langkah-langkah praktis untuk mengimplementasikan LMS di institusi pendidikan...",
      status: "draft",
      category: "Teknologi",
      publishedAt: null,
      lastEdited: "2024-12-15",
      readTime: "12 menit",
      views: 0,
      likes: 0,
      comments: 0,
      isCollaborative: true,
      collaborators: ["Maya Sari", "Budi Santoso"],
    },
    {
      id: 4,
      title: "Inovasi Pembelajaran Berbasis AI",
      excerpt: "Eksplorasi berbagai inovasi dalam pembelajaran yang memanfaatkan kecerdasan buatan...",
      status: "review",
      category: "Teknologi",
      publishedAt: null,
      lastEdited: "2024-12-14",
      readTime: "15 menit",
      views: 0,
      likes: 0,
      comments: 0,
      isCollaborative: false,
      collaborators: [],
    },
    {
      id: 5,
      title: "Strategi Peningkatan Literasi Digital",
      excerpt: "Pendekatan komprehensif untuk meningkatkan literasi digital di kalangan pendidik dan siswa...",
      status: "scheduled",
      category: "Pendidikan",
      publishedAt: "2024-12-20",
      lastEdited: "2024-12-15",
      readTime: "9 menit",
      views: 0,
      likes: 0,
      comments: 0,
      isCollaborative: false,
      collaborators: [],
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "published":
        return <Badge className="bg-green-100 text-green-800 border-green-200">Dipublikasi</Badge>
      case "draft":
        return <Badge variant="secondary">Draft</Badge>
      case "review":
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Review</Badge>
      case "scheduled":
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Terjadwal</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "published":
        return <Eye className="h-4 w-4" />
      case "draft":
        return <Edit className="h-4 w-4" />
      case "review":
        return <Clock className="h-4 w-4" />
      case "scheduled":
        return <Clock className="h-4 w-4" />
      default:
        return <Edit className="h-4 w-4" />
    }
  }

  const filterArticles = (articles: typeof articles) => {
    let filtered = articles

    // Filter by tab
    if (activeTab !== "all") {
      filtered = filtered.filter((article) => article.status === activeTab)
    }

    // Filter by status
    if (statusFilter !== "all") {
      filtered = filtered.filter((article) => article.status === statusFilter)
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (article) =>
          article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    // Sort articles
    switch (sortBy) {
      case "newest":
        filtered.sort((a, b) => new Date(b.lastEdited).getTime() - new Date(a.lastEdited).getTime())
        break
      case "oldest":
        filtered.sort((a, b) => new Date(a.lastEdited).getTime() - new Date(b.lastEdited).getTime())
        break
      case "popular":
        filtered.sort((a, b) => b.views - a.views)
        break
      case "title":
        filtered.sort((a, b) => a.title.localeCompare(b.title))
        break
    }

    return filtered
  }

  const filteredArticles = filterArticles(articles)

  const stats = {
    total: articles.length,
    published: articles.filter((a) => a.status === "published").length,
    drafts: articles.filter((a) => a.status === "draft").length,
    totalViews: articles.reduce((sum, a) => sum + a.views, 0),
    totalLikes: articles.reduce((sum, a) => sum + a.likes, 0),
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Artikel Saya</h1>
              <p className="text-gray-600 dark:text-gray-400">Kelola semua artikel dan draft Anda</p>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700" asChild>
              <Link href="/write">
                <Plus className="h-4 w-4 mr-2" />
                Tulis Artikel Baru
              </Link>
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-5 gap-4 mb-8">
            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">{stats.total}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Artikel</div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-600 mb-1">{stats.published}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Dipublikasi</div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-orange-600 mb-1">{stats.drafts}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Draft</div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-purple-600 mb-1">{stats.totalViews.toLocaleString()}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Views</div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-red-600 mb-1">{stats.totalLikes}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Likes</div>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <Card className="border-0 shadow-sm dark:bg-slate-800 mb-6">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Cari artikel..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Status</SelectItem>
                    <SelectItem value="published">Dipublikasi</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="review">Review</SelectItem>
                    <SelectItem value="scheduled">Terjadwal</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Urutkan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Terbaru</SelectItem>
                    <SelectItem value="oldest">Terlama</SelectItem>
                    <SelectItem value="popular">Terpopuler</SelectItem>
                    <SelectItem value="title">Judul A-Z</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">Semua ({stats.total})</TabsTrigger>
              <TabsTrigger value="published">Dipublikasi ({stats.published})</TabsTrigger>
              <TabsTrigger value="draft">Draft ({stats.drafts})</TabsTrigger>
              <TabsTrigger value="review">Review</TabsTrigger>
              <TabsTrigger value="scheduled">Terjadwal</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="space-y-4">
              {filteredArticles.length === 0 ? (
                <Card className="border-0 shadow-sm dark:bg-slate-800">
                  <CardContent className="p-8 text-center">
                    <Edit className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {searchQuery ? "Tidak ada artikel yang ditemukan" : "Belum ada artikel"}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {searchQuery
                        ? "Coba ubah kata kunci pencarian atau filter yang digunakan"
                        : "Mulai menulis artikel pertama Anda dan bagikan ide dengan komunitas"}
                    </p>
                    {!searchQuery && (
                      <Button className="bg-blue-600 hover:bg-blue-700" asChild>
                        <Link href="/write">
                          <Plus className="h-4 w-4 mr-2" />
                          Tulis Artikel Pertama
                        </Link>
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ) : (
                filteredArticles.map((article) => (
                  <Card
                    key={article.id}
                    className="border-0 shadow-sm dark:bg-slate-800 hover:shadow-md transition-shadow"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-3">
                            {getStatusBadge(article.status)}
                            <Badge variant="secondary">{article.category}</Badge>
                            {article.isCollaborative && (
                              <Badge variant="outline" className="text-blue-600 border-blue-600">
                                Kolaboratif
                              </Badge>
                            )}
                          </div>

                          <h3 className="text-xl font-semibold mb-2 dark:text-white">
                            <Link
                              href={
                                article.status === "published" ? `/articles/${article.id}` : `/write?edit=${article.id}`
                              }
                              className="hover:text-blue-600"
                            >
                              {article.title}
                            </Link>
                          </h3>

                          <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">{article.excerpt}</p>

                          {article.isCollaborative && article.collaborators.length > 0 && (
                            <div className="mb-3">
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                Kolaborator: {article.collaborators.join(", ")}
                              </p>
                            </div>
                          )}

                          <div className="flex items-center space-x-6 text-sm text-gray-500">
                            <span className="flex items-center">
                              <Clock className="h-3 w-3 mr-1" />
                              {article.readTime}
                            </span>

                            {article.status === "published" && (
                              <>
                                <span className="flex items-center">
                                  <Eye className="h-3 w-3 mr-1" />
                                  {article.views} views
                                </span>
                                <span className="flex items-center">
                                  <Heart className="h-3 w-3 mr-1" />
                                  {article.likes} likes
                                </span>
                                <span className="flex items-center">
                                  <MessageSquare className="h-3 w-3 mr-1" />
                                  {article.comments} komentar
                                </span>
                              </>
                            )}

                            <span>
                              {article.publishedAt
                                ? `Dipublikasi ${new Date(article.publishedAt).toLocaleDateString("id-ID")}`
                                : `Terakhir diedit ${new Date(article.lastEdited).toLocaleDateString("id-ID")}`}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2 ml-4">
                          {article.status === "published" && (
                            <Button variant="outline" size="sm" asChild>
                              <Link href={`/articles/${article.id}`}>
                                <Eye className="h-4 w-4 mr-1" />
                                Lihat
                              </Link>
                            </Button>
                          )}

                          <Button variant="outline" size="sm" asChild>
                            <Link href={`/write?edit=${article.id}`}>
                              <Edit className="h-4 w-4 mr-1" />
                              Edit
                            </Link>
                          </Button>

                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              {article.status === "published" && (
                                <>
                                  <DropdownMenuItem>
                                    <Share2 className="h-4 w-4 mr-2" />
                                    Bagikan
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <BarChart3 className="h-4 w-4 mr-2" />
                                    Lihat Statistik
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                </>
                              )}
                              <DropdownMenuItem>
                                <Edit className="h-4 w-4 mr-2" />
                                Duplikasi
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-red-600">
                                <Trash2 className="h-4 w-4 mr-2" />
                                Hapus
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>
          </Tabs>

          {/* Load More */}
          {filteredArticles.length > 0 && (
            <div className="text-center mt-8">
              <Button variant="outline">Muat Lebih Banyak</Button>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}
