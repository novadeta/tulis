import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Users, GitBranch, Clock, Star, MessageSquare, Plus, Edit } from "lucide-react"
import Header from "../components/header"
import Footer from "../components/footer"

export default function CollaborativePage() {
  const collaborativeArticles = [
    {
      id: 1,
      title: "Panduan Lengkap Transformasi Digital Indonesia",
      description: "Artikel komprehensif tentang strategi transformasi digital di berbagai sektor Indonesia",
      category: "Teknologi",
      status: "active",
      progress: 75,
      contributors: [
        { name: "Dr. Sarah Wijaya", avatar: "/placeholder.svg?height=32&width=32" },
        { name: "Maya Sari", avatar: "/placeholder.svg?height=32&width=32" },
        { name: "Budi Santoso", avatar: "/placeholder.svg?height=32&width=32" },
        { name: "Andi Pratama", avatar: "/placeholder.svg?height=32&width=32" },
      ],
      totalContributors: 12,
      sections: 8,
      completedSections: 6,
      lastUpdate: "2 jam lalu",
      likes: 89,
      comments: 23,
      targetCompletion: "15 Desember 2024",
    },
    {
      id: 2,
      title: "Ensiklopedia Budaya Nusantara",
      description: "Dokumentasi lengkap kebudayaan Indonesia dari Sabang sampai Merauke",
      category: "Budaya",
      status: "active",
      progress: 45,
      contributors: [
        { name: "Andi Pratama", avatar: "/placeholder.svg?height=32&width=32" },
        { name: "Siti Nurhaliza", avatar: "/placeholder.svg?height=32&width=32" },
        { name: "Rini Kusuma", avatar: "/placeholder.svg?height=32&width=32" },
      ],
      totalContributors: 25,
      sections: 34,
      completedSections: 15,
      lastUpdate: "1 hari lalu",
      likes: 156,
      comments: 67,
      targetCompletion: "31 Januari 2025",
    },
    {
      id: 3,
      title: "Strategi Ekonomi Berkelanjutan Indonesia 2030",
      description: "Roadmap pembangunan ekonomi berkelanjutan Indonesia menuju 2030",
      category: "Ekonomi",
      status: "planning",
      progress: 20,
      contributors: [
        { name: "Maya Sari", avatar: "/placeholder.svg?height=32&width=32" },
        { name: "Prof. Budi Santoso", avatar: "/placeholder.svg?height=32&width=32" },
      ],
      totalContributors: 8,
      sections: 12,
      completedSections: 2,
      lastUpdate: "3 hari lalu",
      likes: 45,
      comments: 12,
      targetCompletion: "28 Februari 2025",
    },
    {
      id: 4,
      title: "Inovasi Pendidikan Indonesia: Dari Tradisional ke Digital",
      description: "Perjalanan transformasi sistem pendidikan Indonesia dan inovasi pembelajaran",
      category: "Pendidikan",
      status: "completed",
      progress: 100,
      contributors: [
        { name: "Prof. Budi Santoso", avatar: "/placeholder.svg?height=32&width=32" },
        { name: "Dr. Sarah Wijaya", avatar: "/placeholder.svg?height=32&width=32" },
        { name: "Tim Kolaborasi", avatar: "/placeholder.svg?height=32&width=32" },
      ],
      totalContributors: 15,
      sections: 10,
      completedSections: 10,
      lastUpdate: "1 minggu lalu",
      likes: 234,
      comments: 89,
      targetCompletion: "Selesai",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 border-green-200">Aktif</Badge>
      case "planning":
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Perencanaan</Badge>
      case "completed":
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Selesai</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Artikel Kolaboratif</h1>
          <p className="text-gray-600 mb-6">
            Bergabunglah dalam proyek penulisan kolaboratif dan ciptakan konten berkualitas bersama
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Buat Proyek Baru
            </Button>
            <Button variant="outline">
              <Users className="h-4 w-4 mr-2" />
              Panduan Kolaborasi
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600 mb-1">24</div>
              <div className="text-sm text-gray-600">Proyek Aktif</div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600 mb-1">156</div>
              <div className="text-sm text-gray-600">Kontributor</div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-600 mb-1">8</div>
              <div className="text-sm text-gray-600">Artikel Selesai</div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-orange-600 mb-1">12</div>
              <div className="text-sm text-gray-600">Dalam Perencanaan</div>
            </CardContent>
          </Card>
        </div>

        {/* Collaborative Articles */}
        <div className="space-y-6">
          {collaborativeArticles.map((article) => (
            <Card key={article.id} className="hover:shadow-lg transition-shadow border-0 shadow-sm">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <Badge variant="secondary">{article.category}</Badge>
                    {getStatusBadge(article.status)}
                  </div>
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>

                <CardTitle className="text-xl mb-2 hover:text-blue-600 cursor-pointer">{article.title}</CardTitle>

                <p className="text-gray-600 text-sm mb-4">{article.description}</p>
              </CardHeader>

              <CardContent className="pt-0">
                {/* Progress */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Progress</span>
                    <span className="text-sm text-gray-500">
                      {article.completedSections}/{article.sections} bagian selesai
                    </span>
                  </div>
                  <Progress value={article.progress} className="h-2" />
                  <div className="text-xs text-gray-500 mt-1">{article.progress}% selesai</div>
                </div>

                {/* Contributors */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Kontributor</span>
                    <span className="text-sm text-gray-500">{article.totalContributors} orang</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex -space-x-2">
                      {article.contributors.slice(0, 4).map((contributor, index) => (
                        <Avatar key={index} className="h-8 w-8 border-2 border-white">
                          <AvatarImage src={contributor.avatar || "/placeholder.svg"} />
                          <AvatarFallback className="text-xs">{contributor.name[0]}</AvatarFallback>
                        </Avatar>
                      ))}
                      {article.totalContributors > 4 && (
                        <div className="h-8 w-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center">
                          <span className="text-xs text-gray-600">+{article.totalContributors - 4}</span>
                        </div>
                      )}
                    </div>
                    <Button variant="outline" size="sm" className="ml-4">
                      <Plus className="h-3 w-3 mr-1" />
                      Bergabung
                    </Button>
                  </div>
                </div>

                {/* Meta Info */}
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {article.lastUpdate}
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
                  <div className="text-xs">Target: {article.targetCompletion}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* How It Works */}
        <div className="mt-16 bg-white rounded-lg shadow-sm border p-8">
          <h2 className="text-2xl font-bold text-center mb-8">Cara Kerja Kolaborasi</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 text-blue-600 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Plus className="h-8 w-8" />
              </div>
              <h3 className="font-semibold mb-2">1. Buat atau Bergabung</h3>
              <p className="text-gray-600 text-sm">
                Buat proyek artikel baru atau bergabung dengan proyek yang sudah ada
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 text-green-600 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Edit className="h-8 w-8" />
              </div>
              <h3 className="font-semibold mb-2">2. Kontribusi Konten</h3>
              <p className="text-gray-600 text-sm">Tulis, edit, dan review bagian artikel sesuai keahlian Anda</p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 text-purple-600 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <GitBranch className="h-8 w-8" />
              </div>
              <h3 className="font-semibold mb-2">3. Publikasi Bersama</h3>
              <p className="text-gray-600 text-sm">Artikel dipublikasikan dengan kredit untuk semua kontributor</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
