"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { PenTool, Eye, Heart, MessageSquare, Users, TrendingUp, Star, BookOpen, BarChart3, Plus } from "lucide-react"
import Link from "next/link"
import Header from "../components/header"
import Footer from "../components/footer"

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview")

  // Mock data
  const stats = {
    totalArticles: 12,
    totalViews: 15420,
    totalLikes: 892,
    totalComments: 156,
    followers: 2100,
    following: 145,
  }

  const recentArticles = [
    {
      id: 1,
      title: "Masa Depan Teknologi AI dalam Pendidikan Indonesia",
      status: "published",
      publishedAt: "2 hari lalu",
      views: 1250,
      likes: 124,
      comments: 23,
      category: "Teknologi",
    },
    {
      id: 2,
      title: "Transformasi Digital Sekolah Pasca Pandemi",
      status: "published",
      publishedAt: "1 minggu lalu",
      views: 890,
      likes: 89,
      comments: 15,
      category: "Pendidikan",
    },
    {
      id: 3,
      title: "Inovasi Pembelajaran Berbasis AI",
      status: "draft",
      publishedAt: "Draft",
      views: 0,
      likes: 0,
      comments: 0,
      category: "Teknologi",
    },
  ]

  const collaborativeProjects = [
    {
      id: 1,
      title: "Panduan Lengkap Transformasi Digital Indonesia",
      progress: 75,
      contributors: 12,
      role: "Lead Author",
      lastUpdate: "2 jam lalu",
    },
    {
      id: 2,
      title: "Ensiklopedia Budaya Nusantara",
      progress: 45,
      contributors: 25,
      role: "Contributor",
      lastUpdate: "1 hari lalu",
    },
  ]

  const recentActivity = [
    {
      type: "comment",
      message: "Maya Sari berkomentar di artikel Anda",
      article: "Masa Depan Teknologi AI dalam Pendidikan Indonesia",
      time: "2 jam lalu",
    },
    {
      type: "like",
      message: "15 orang menyukai artikel Anda",
      article: "Transformasi Digital Sekolah Pasca Pandemi",
      time: "4 jam lalu",
    },
    {
      type: "follow",
      message: "Andi Pratama mulai mengikuti Anda",
      time: "6 jam lalu",
    },
    {
      type: "collaboration",
      message: "Undangan kolaborasi baru",
      article: "Strategi Ekonomi Berkelanjutan Indonesia 2030",
      time: "1 hari lalu",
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
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "comment":
        return <MessageSquare className="h-4 w-4 text-blue-600" />
      case "like":
        return <Heart className="h-4 w-4 text-red-600" />
      case "follow":
        return <Users className="h-4 w-4 text-green-600" />
      case "collaboration":
        return <Users className="h-4 w-4 text-purple-600" />
      default:
        return <Star className="h-4 w-4 text-gray-600" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
              <p className="text-gray-600 dark:text-gray-400">Selamat datang kembali, Dr. Sarah Wijaya</p>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700" asChild>
              <Link href="/write">
                <PenTool className="h-4 w-4 mr-2" />
                Tulis Artikel Baru
              </Link>
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardContent className="p-4 text-center">
                <BookOpen className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalArticles}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Artikel</div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardContent className="p-4 text-center">
                <Eye className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stats.totalViews.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Views</div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardContent className="p-4 text-center">
                <Heart className="h-8 w-8 text-red-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalLikes}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Likes</div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardContent className="p-4 text-center">
                <MessageSquare className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalComments}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Komentar</div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardContent className="p-4 text-center">
                <Users className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stats.followers.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Pengikut</div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardContent className="p-4 text-center">
                <TrendingUp className="h-8 w-8 text-indigo-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.following}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Mengikuti</div>
              </CardContent>
            </Card>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Ringkasan</TabsTrigger>
              <TabsTrigger value="articles">Artikel Saya</TabsTrigger>
              <TabsTrigger value="collaborative">Kolaboratif</TabsTrigger>
              <TabsTrigger value="analytics">Analitik</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Recent Articles */}
                <Card className="border-0 shadow-sm dark:bg-slate-800">
                  <CardHeader>
                    <CardTitle>Artikel Terbaru</CardTitle>
                    <CardDescription>Artikel yang baru-baru ini Anda tulis</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {recentArticles.slice(0, 3).map((article) => (
                      <div
                        key={article.id}
                        className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-700 rounded-lg"
                      >
                        <div className="flex-1">
                          <h4 className="font-medium text-sm line-clamp-1 dark:text-white">{article.title}</h4>
                          <div className="flex items-center space-x-2 mt-1">
                            {getStatusBadge(article.status)}
                            <span className="text-xs text-gray-500">{article.publishedAt}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 text-xs text-gray-500">
                          <span className="flex items-center">
                            <Eye className="h-3 w-3 mr-1" />
                            {article.views}
                          </span>
                          <span className="flex items-center">
                            <Heart className="h-3 w-3 mr-1" />
                            {article.likes}
                          </span>
                        </div>
                      </div>
                    ))}
                    <Button variant="outline" className="w-full" asChild>
                      <Link href="/my-articles">Lihat Semua Artikel</Link>
                    </Button>
                  </CardContent>
                </Card>

                {/* Recent Activity */}
                <Card className="border-0 shadow-sm dark:bg-slate-800">
                  <CardHeader>
                    <CardTitle>Aktivitas Terbaru</CardTitle>
                    <CardDescription>Update terbaru dari komunitas</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {recentActivity.map((activity, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="mt-1">{getActivityIcon(activity.type)}</div>
                        <div className="flex-1">
                          <p className="text-sm dark:text-white">{activity.message}</p>
                          {activity.article && (
                            <p className="text-xs text-blue-600 hover:underline cursor-pointer">{activity.article}</p>
                          )}
                          <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Collaborative Projects */}
              <Card className="border-0 shadow-sm dark:bg-slate-800">
                <CardHeader>
                  <CardTitle>Proyek Kolaboratif</CardTitle>
                  <CardDescription>Proyek yang sedang Anda kerjakan bersama</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {collaborativeProjects.map((project) => (
                      <div key={project.id} className="p-4 bg-gray-50 dark:bg-slate-700 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="outline">{project.role}</Badge>
                          <span className="text-xs text-gray-500">{project.lastUpdate}</span>
                        </div>
                        <h4 className="font-medium text-sm mb-2 dark:text-white">{project.title}</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs text-gray-500">
                            <span>{project.progress}% selesai</span>
                            <span>{project.contributors} kontributor</span>
                          </div>
                          <Progress value={project.progress} className="h-2" />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Articles Tab */}
            <TabsContent value="articles" className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold dark:text-white">Artikel Saya</h3>
                <Button className="bg-blue-600 hover:bg-blue-700" asChild>
                  <Link href="/write">
                    <Plus className="h-4 w-4 mr-2" />
                    Artikel Baru
                  </Link>
                </Button>
              </div>

              <div className="space-y-4">
                {recentArticles.map((article) => (
                  <Card key={article.id} className="border-0 shadow-sm dark:bg-slate-800">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            {getStatusBadge(article.status)}
                            <Badge variant="secondary">{article.category}</Badge>
                          </div>
                          <h4 className="font-semibold text-lg mb-2 dark:text-white">
                            <Link href={`/articles/${article.id}`} className="hover:text-blue-600">
                              {article.title}
                            </Link>
                          </h4>
                          <p className="text-sm text-gray-500 mb-4">{article.publishedAt}</p>
                        </div>
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                      </div>

                      <div className="flex items-center space-x-6 text-sm text-gray-500">
                        <span className="flex items-center">
                          <Eye className="h-4 w-4 mr-1" />
                          {article.views} views
                        </span>
                        <span className="flex items-center">
                          <Heart className="h-4 w-4 mr-1" />
                          {article.likes} likes
                        </span>
                        <span className="flex items-center">
                          <MessageSquare className="h-4 w-4 mr-1" />
                          {article.comments} komentar
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Collaborative Tab */}
            <TabsContent value="collaborative" className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold dark:text-white">Proyek Kolaboratif</h3>
                <Button variant="outline" asChild>
                  <Link href="/collaborative">
                    <Plus className="h-4 w-4 mr-2" />
                    Buat Proyek Baru
                  </Link>
                </Button>
              </div>

              <div className="space-y-4">
                {collaborativeProjects.map((project) => (
                  <Card key={project.id} className="border-0 shadow-sm dark:bg-slate-800">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <Badge variant="outline">{project.role}</Badge>
                            <Badge className="bg-green-100 text-green-800 border-green-200">Aktif</Badge>
                          </div>
                          <h4 className="font-semibold text-lg mb-2 dark:text-white">{project.title}</h4>
                          <p className="text-sm text-gray-500">Terakhir diupdate: {project.lastUpdate}</p>
                        </div>
                        <Button variant="outline" size="sm">
                          Lihat Detail
                        </Button>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="dark:text-white">Progress: {project.progress}%</span>
                          <span className="text-gray-500">{project.contributors} kontributor</span>
                        </div>
                        <Progress value={project.progress} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-0 shadow-sm dark:bg-slate-800">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <BarChart3 className="h-5 w-5 mr-2" />
                      Performa Artikel
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm dark:text-white">Views bulan ini</span>
                        <span className="font-semibold text-green-600">+23%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm dark:text-white">Engagement rate</span>
                        <span className="font-semibold text-blue-600">8.5%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm dark:text-white">Artikel terpopuler</span>
                        <span className="text-sm text-gray-500">AI dalam Pendidikan</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-sm dark:bg-slate-800">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Users className="h-5 w-5 mr-2" />
                      Pertumbuhan Pengikut
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm dark:text-white">Pengikut baru minggu ini</span>
                        <span className="font-semibold text-green-600">+47</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm dark:text-white">Total pengikut</span>
                        <span className="font-semibold dark:text-white">2,100</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm dark:text-white">Tingkat retensi</span>
                        <span className="font-semibold text-blue-600">94%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-0 shadow-sm dark:bg-slate-800">
                <CardHeader>
                  <CardTitle>Artikel Terpopuler</CardTitle>
                  <CardDescription>Artikel dengan performa terbaik bulan ini</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentArticles
                      .filter((article) => article.status === "published")
                      .map((article, index) => (
                        <div
                          key={article.id}
                          className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-700 rounded-lg"
                        >
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                              <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                                #{index + 1}
                              </span>
                            </div>
                            <div>
                              <h4 className="font-medium text-sm dark:text-white">{article.title}</h4>
                              <p className="text-xs text-gray-500">{article.category}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold dark:text-white">{article.views} views</p>
                            <p className="text-xs text-gray-500">{article.likes} likes</p>
                          </div>
                        </div>
                      ))}
                  </div>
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
