"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  MapPin,
  Calendar,
  LinkIcon,
  Users,
  Star,
  MessageSquare,
  Clock,
  UserPlus,
  UserCheck,
  Share2,
  MoreHorizontal,
} from "lucide-react"
import Link from "next/link"
import Header from "../../components/header"
import Footer from "../../components/footer"

export default function ProfilePage({ params }: { params: { id: string } }) {
  const [isFollowing, setIsFollowing] = useState(false)
  const [activeTab, setActiveTab] = useState("articles")

  // Mock profile data
  const profile = {
    id: params.id,
    name: "Dr. Sarah Wijaya",
    username: "@sarahwijaya",
    avatar: "/placeholder.svg?height=120&width=120",
    coverImage: "/placeholder.svg?height=300&width=800",
    bio: "Pakar teknologi pendidikan dengan pengalaman 15+ tahun. Fokus pada implementasi AI dalam pembelajaran dan transformasi digital sektor pendidikan Indonesia.",
    location: "Jakarta, Indonesia",
    website: "https://sarahwijaya.com",
    joinedDate: "Bergabung Maret 2020",
    isVerified: true,
    stats: {
      followers: 2100,
      following: 145,
      articles: 45,
      totalLikes: 12500,
      totalViews: 125000,
    },
    specialties: ["Teknologi", "Pendidikan", "AI", "Digital Learning"],
    socialLinks: {
      twitter: "@sarahwijaya",
      linkedin: "sarah-wijaya-phd",
    },
  }

  const articles = [
    {
      id: 1,
      title: "Masa Depan Teknologi AI dalam Pendidikan Indonesia",
      excerpt:
        "Bagaimana kecerdasan buatan dapat mengubah lanskap pendidikan di Indonesia dan tantangan yang harus dihadapi...",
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
      title: "Transformasi Digital Sekolah Pasca Pandemi",
      excerpt: "Pembelajaran dari implementasi teknologi selama pandemi dan strategi pengembangan ke depan...",
      category: "Pendidikan",
      publishedAt: "1 minggu lalu",
      readTime: "10 menit",
      likes: 89,
      comments: 15,
      views: 890,
      isCollaborative: false,
    },
    {
      id: 3,
      title: "Panduan Implementasi Learning Management System",
      excerpt: "Langkah-langkah praktis untuk mengimplementasikan LMS di institusi pendidikan...",
      category: "Teknologi",
      publishedAt: "2 minggu lalu",
      readTime: "12 menit",
      likes: 67,
      comments: 8,
      views: 650,
      isCollaborative: true,
    },
  ]

  const collaborativeProjects = [
    {
      id: 1,
      title: "Panduan Lengkap Transformasi Digital Indonesia",
      description: "Artikel komprehensif tentang strategi transformasi digital di berbagai sektor Indonesia",
      status: "active",
      progress: 75,
      contributors: 12,
      role: "Lead Author",
    },
    {
      id: 2,
      title: "Inovasi Pendidikan Indonesia: Dari Tradisional ke Digital",
      description: "Perjalanan transformasi sistem pendidikan Indonesia dan inovasi pembelajaran",
      status: "completed",
      progress: 100,
      contributors: 15,
      role: "Co-Author",
    },
  ]

  const followers = [
    {
      id: 1,
      name: "Maya Sari",
      username: "@mayasari",
      avatar: "/placeholder.svg?height=40&width=40",
      bio: "Ekonom muda yang concern terhadap UMKM",
      isFollowing: true,
    },
    {
      id: 2,
      name: "Andi Pratama",
      username: "@andipratama",
      avatar: "/placeholder.svg?height=40&width=40",
      bio: "Sejarawan dan budayawan",
      isFollowing: false,
    },
    {
      id: 3,
      name: "Budi Santoso",
      username: "@budisantoso",
      avatar: "/placeholder.svg?height=40&width=40",
      bio: "Profesor pendidikan",
      isFollowing: true,
    },
  ]

  const handleFollow = () => {
    setIsFollowing(!isFollowing)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Profile Header */}
          <Card className="mb-8 border-0 shadow-lg dark:bg-slate-800">
            {/* Cover Image */}
            <div className="h-48 bg-gradient-to-r from-blue-500 to-purple-600 rounded-t-lg relative">
              <div className="absolute inset-0 bg-black/20 rounded-t-lg" />
            </div>

            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-start md:items-end space-y-4 md:space-y-0 md:space-x-6 -mt-16">
                {/* Avatar */}
                <div className="relative">
                  <Avatar className="h-32 w-32 border-4 border-white dark:border-slate-800">
                    <AvatarImage src={profile.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="text-2xl">{profile.name[0]}</AvatarFallback>
                  </Avatar>
                  {profile.isVerified && (
                    <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white rounded-full p-2">
                      <Star className="h-4 w-4" />
                    </div>
                  )}
                </div>

                {/* Profile Info */}
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div>
                      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">{profile.name}</h1>
                      <p className="text-gray-600 dark:text-gray-400 mb-2">{profile.username}</p>
                    </div>

                    <div className="flex space-x-3">
                      <Button
                        onClick={handleFollow}
                        className={isFollowing ? "bg-gray-600 hover:bg-gray-700" : "bg-blue-600 hover:bg-blue-700"}
                      >
                        {isFollowing ? (
                          <>
                            <UserCheck className="h-4 w-4 mr-2" />
                            Mengikuti
                          </>
                        ) : (
                          <>
                            <UserPlus className="h-4 w-4 mr-2" />
                            Ikuti
                          </>
                        )}
                      </Button>
                      <Button variant="outline">
                        <Share2 className="h-4 w-4 mr-2" />
                        Bagikan
                      </Button>
                      <Button variant="outline" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <p className="text-gray-700 dark:text-gray-300 mt-4 mb-4 leading-relaxed">{profile.bio}</p>

                  {/* Profile Details */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                    <span className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {profile.location}
                    </span>
                    <span className="flex items-center">
                      <LinkIcon className="h-4 w-4 mr-1" />
                      <a href={profile.website} className="text-blue-600 hover:underline">
                        {profile.website}
                      </a>
                    </span>
                    <span className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {profile.joinedDate}
                    </span>
                  </div>

                  {/* Specialties */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {profile.specialties.map((specialty, index) => (
                      <Badge key={index} variant="secondary">
                        {specialty}
                      </Badge>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                    <div>
                      <div className="font-bold text-blue-600 text-lg">{profile.stats.followers.toLocaleString()}</div>
                      <div className="text-sm text-gray-500">Pengikut</div>
                    </div>
                    <div>
                      <div className="font-bold text-green-600 text-lg">{profile.stats.following}</div>
                      <div className="text-sm text-gray-500">Mengikuti</div>
                    </div>
                    <div>
                      <div className="font-bold text-purple-600 text-lg">{profile.stats.articles}</div>
                      <div className="text-sm text-gray-500">Artikel</div>
                    </div>
                    <div>
                      <div className="font-bold text-red-600 text-lg">{profile.stats.totalLikes.toLocaleString()}</div>
                      <div className="text-sm text-gray-500">Total Likes</div>
                    </div>
                    <div>
                      <div className="font-bold text-orange-600 text-lg">
                        {profile.stats.totalViews.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-500">Total Views</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Content Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="articles">Artikel</TabsTrigger>
              <TabsTrigger value="collaborative">Kolaboratif</TabsTrigger>
              <TabsTrigger value="followers">Pengikut</TabsTrigger>
              <TabsTrigger value="following">Mengikuti</TabsTrigger>
            </TabsList>

            {/* Articles Tab */}
            <TabsContent value="articles" className="space-y-6">
              {articles.map((article) => (
                <Card
                  key={article.id}
                  className="hover:shadow-lg transition-shadow border-0 shadow-sm dark:bg-slate-800"
                >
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
                    <CardTitle className="text-xl leading-tight hover:text-blue-600 cursor-pointer dark:text-white">
                      <Link href={`/articles/${article.id}`}>{article.title}</Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">{article.excerpt}</p>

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
                      <span className="text-xs">{article.publishedAt}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            {/* Collaborative Tab */}
            <TabsContent value="collaborative" className="space-y-6">
              {collaborativeProjects.map((project) => (
                <Card
                  key={project.id}
                  className="hover:shadow-lg transition-shadow border-0 shadow-sm dark:bg-slate-800"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant={project.status === "completed" ? "default" : "secondary"}>
                        {project.status === "completed" ? "Selesai" : "Aktif"}
                      </Badge>
                      <Badge variant="outline">{project.role}</Badge>
                    </div>
                    <CardTitle className="text-lg dark:text-white">
                      <Link href={`/collaborative/${project.id}`} className="hover:text-blue-600">
                        {project.title}
                      </Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{project.description}</p>

                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center space-x-4">
                        <span>{project.progress}% selesai</span>
                        <span className="flex items-center">
                          <Users className="h-3 w-3 mr-1" />
                          {project.contributors} kontributor
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            {/* Followers Tab */}
            <TabsContent value="followers" className="space-y-4">
              {followers.map((follower) => (
                <Card
                  key={follower.id}
                  className="hover:shadow-lg transition-shadow border-0 shadow-sm dark:bg-slate-800"
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Link href={`/profile/${follower.id}`}>
                          <Avatar className="h-12 w-12 hover:scale-105 transition-transform">
                            <AvatarImage src={follower.avatar || "/placeholder.svg"} />
                            <AvatarFallback>{follower.name[0]}</AvatarFallback>
                          </Avatar>
                        </Link>
                        <div>
                          <Link
                            href={`/profile/${follower.id}`}
                            className="font-semibold text-gray-900 dark:text-white hover:text-blue-600"
                          >
                            {follower.name}
                          </Link>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{follower.username}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{follower.bio}</p>
                        </div>
                      </div>
                      <Button variant={follower.isFollowing ? "outline" : "default"} size="sm">
                        {follower.isFollowing ? "Mengikuti" : "Ikuti Balik"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            {/* Following Tab */}
            <TabsContent value="following" className="space-y-4">
              {followers.map((following) => (
                <Card
                  key={following.id}
                  className="hover:shadow-lg transition-shadow border-0 shadow-sm dark:bg-slate-800"
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Link href={`/profile/${following.id}`}>
                          <Avatar className="h-12 w-12 hover:scale-105 transition-transform">
                            <AvatarImage src={following.avatar || "/placeholder.svg"} />
                            <AvatarFallback>{following.name[0]}</AvatarFallback>
                          </Avatar>
                        </Link>
                        <div>
                          <Link
                            href={`/profile/${following.id}`}
                            className="font-semibold text-gray-900 dark:text-white hover:text-blue-600"
                          >
                            {following.name}
                          </Link>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{following.username}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{following.bio}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Berhenti Mengikuti
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </div>
  )
}
