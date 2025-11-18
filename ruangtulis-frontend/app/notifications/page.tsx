"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bell, Heart, MessageSquare, Users, BookOpen, Settings, Check, Trash2, MoreHorizontal } from "lucide-react"
import Link from "next/link"
import Header from "../components/header"
import Footer from "../components/footer"

export default function NotificationsPage() {
  const [activeTab, setActiveTab] = useState("all")
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "comment",
      title: "Komentar baru di artikel Anda",
      message: "Maya Sari berkomentar: 'Artikel yang sangat menarik! Saya setuju dengan poin tentang AI...'",
      article: "Masa Depan Teknologi AI dalam Pendidikan Indonesia",
      user: {
        name: "Maya Sari",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      time: "2 jam lalu",
      isRead: false,
    },
    {
      id: 2,
      type: "like",
      title: "Artikel Anda disukai",
      message: "15 orang menyukai artikel Anda",
      article: "Transformasi Digital Sekolah Pasca Pandemi",
      time: "4 jam lalu",
      isRead: false,
    },
    {
      id: 3,
      type: "follow",
      title: "Pengikut baru",
      message: "Andi Pratama mulai mengikuti Anda",
      user: {
        name: "Andi Pratama",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      time: "6 jam lalu",
      isRead: true,
    },
    {
      id: 4,
      type: "collaboration",
      title: "Undangan kolaborasi",
      message: "Anda diundang untuk berkolaborasi dalam proyek 'Strategi Ekonomi Berkelanjutan Indonesia 2030'",
      user: {
        name: "Tim Kolaborasi",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      time: "1 hari lalu",
      isRead: true,
    },
    {
      id: 5,
      type: "article",
      title: "Artikel baru dari penulis yang Anda ikuti",
      message: "Budi Santoso menerbitkan artikel baru: 'Kurikulum Merdeka: Peluang dan Tantangan'",
      user: {
        name: "Budi Santoso",
        avatar: "/placeholder.svg?height=40&width=40",
      },
      time: "2 hari lalu",
      isRead: true,
    },
  ])

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "comment":
        return <MessageSquare className="h-5 w-5 text-blue-600" />
      case "like":
        return <Heart className="h-5 w-5 text-red-600" />
      case "follow":
        return <Users className="h-5 w-5 text-green-600" />
      case "collaboration":
        return <Users className="h-5 w-5 text-purple-600" />
      case "article":
        return <BookOpen className="h-5 w-5 text-orange-600" />
      default:
        return <Bell className="h-5 w-5 text-gray-600" />
    }
  }

  const markAsRead = (id: number) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, isRead: true } : notif)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, isRead: true })))
  }

  const deleteNotification = (id: number) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id))
  }

  const filterNotifications = (type: string) => {
    if (type === "all") return notifications
    if (type === "unread") return notifications.filter((n) => !n.isRead)
    return notifications.filter((n) => n.type === type)
  }

  const unreadCount = notifications.filter((n) => !n.isRead).length

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Notifikasi</h1>
              <p className="text-gray-600 dark:text-gray-400">
                {unreadCount > 0 ? `${unreadCount} notifikasi belum dibaca` : "Semua notifikasi sudah dibaca"}
              </p>
            </div>
            <div className="flex space-x-3">
              {unreadCount > 0 && (
                <Button variant="outline" onClick={markAllAsRead}>
                  <Check className="h-4 w-4 mr-2" />
                  Tandai Semua Dibaca
                </Button>
              )}
              <Button variant="outline" asChild>
                <Link href="/settings">
                  <Settings className="h-4 w-4 mr-2" />
                  Pengaturan
                </Link>
              </Button>
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="all">
                Semua
                {unreadCount > 0 && (
                  <Badge variant="destructive" className="ml-2 h-5 w-5 p-0 text-xs">
                    {unreadCount}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="unread">Belum Dibaca</TabsTrigger>
              <TabsTrigger value="comment">Komentar</TabsTrigger>
              <TabsTrigger value="like">Likes</TabsTrigger>
              <TabsTrigger value="follow">Pengikut</TabsTrigger>
              <TabsTrigger value="collaboration">Kolaborasi</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="space-y-4">
              {filterNotifications(activeTab).length === 0 ? (
                <Card className="border-0 shadow-sm dark:bg-slate-800">
                  <CardContent className="p-8 text-center">
                    <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Tidak ada notifikasi</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {activeTab === "unread"
                        ? "Semua notifikasi sudah dibaca"
                        : "Belum ada notifikasi di kategori ini"}
                    </p>
                  </CardContent>
                </Card>
              ) : (
                filterNotifications(activeTab).map((notification) => (
                  <Card
                    key={notification.id}
                    className={`border-0 shadow-sm dark:bg-slate-800 transition-all hover:shadow-md ${
                      !notification.isRead ? "bg-blue-50 dark:bg-blue-950/20 border-l-4 border-l-blue-500" : ""
                    }`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-4">
                        {/* Icon */}
                        <div className="mt-1">{getNotificationIcon(notification.type)}</div>

                        {/* Avatar */}
                        {notification.user && (
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={notification.user.avatar || "/placeholder.svg"} />
                            <AvatarFallback>{notification.user.name[0]}</AvatarFallback>
                          </Avatar>
                        )}

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4
                                className={`font-medium ${!notification.isRead ? "text-gray-900 dark:text-white" : "text-gray-700 dark:text-gray-300"}`}
                              >
                                {notification.title}
                              </h4>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{notification.message}</p>
                              {notification.article && (
                                <Link
                                  href={`/articles/${notification.id}`}
                                  className="text-sm text-blue-600 hover:underline mt-1 block"
                                >
                                  {notification.article}
                                </Link>
                              )}
                              <p className="text-xs text-gray-500 mt-2">{notification.time}</p>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center space-x-2 ml-4">
                              {!notification.isRead && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => markAsRead(notification.id)}
                                  className="text-blue-600 hover:text-blue-700"
                                >
                                  <Check className="h-4 w-4" />
                                </Button>
                              )}
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteNotification(notification.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </div>
  )
}
