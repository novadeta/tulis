"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import {
  Heart,
  MessageSquare,
  Share2,
  Bookmark,
  Clock,
  Eye,
  Users,
  ThumbsUp,
  Reply,
  MoreHorizontal,
  Flag,
} from "lucide-react"
import Link from "next/link"
import Header from "../../components/header"
import Footer from "../../components/footer"

export default function ArticleDetailPage({ params }: { params: { id: string } }) {
  const [isLiked, setIsLiked] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [newComment, setNewComment] = useState("")
  const [comments, setComments] = useState([
    {
      id: 1,
      author: "Maya Sari",
      authorId: "maya-sari",
      avatar: "/placeholder.svg?height=40&width=40",
      content:
        "Artikel yang sangat menarik! Saya setuju bahwa AI akan mengubah cara kita belajar. Namun, bagaimana dengan tantangan infrastruktur di daerah terpencil?",
      timestamp: "2 jam lalu",
      likes: 12,
      replies: [
        {
          id: 11,
          author: "Dr. Sarah Wijaya",
          authorId: "sarah-wijaya",
          avatar: "/placeholder.svg?height=32&width=32",
          content:
            "Terima kasih atas pertanyaannya! Memang infrastruktur masih menjadi tantangan utama. Dalam artikel selanjutnya saya akan membahas solusi alternatif seperti pembelajaran offline-first.",
          timestamp: "1 jam lalu",
          likes: 8,
        },
      ],
    },
    {
      id: 2,
      author: "Budi Santoso",
      authorId: "budi-santoso",
      avatar: "/placeholder.svg?height=40&width=40",
      content:
        "Implementasi AI dalam pendidikan memang menjanjikan, tapi kita juga perlu mempertimbangkan aspek etika dan privasi data siswa.",
      timestamp: "4 jam lalu",
      likes: 8,
      replies: [],
    },
    {
      id: 3,
      author: "Andi Pratama",
      authorId: "andi-pratama",
      avatar: "/placeholder.svg?height=40&width=40",
      content:
        "Sebagai pendidik, saya sangat tertarik dengan konsep personalized learning yang disebutkan. Apakah sudah ada pilot project di Indonesia?",
      timestamp: "6 jam lalu",
      likes: 15,
      replies: [],
    },
  ])

  // Mock article data
  const article = {
    id: params.id,
    title: "Masa Depan Teknologi AI dalam Pendidikan Indonesia",
    content: `
      <p>Kecerdasan buatan (AI) telah menjadi salah satu teknologi paling revolusioner di abad ke-21, dan dampaknya terhadap sektor pendidikan tidak dapat diabaikan. Di Indonesia, dengan populasi lebih dari 270 juta jiwa dan sistem pendidikan yang kompleks, implementasi AI dalam pendidikan menawarkan peluang besar sekaligus tantangan yang tidak mudah.</p>

      <h2>Potensi AI dalam Transformasi Pendidikan</h2>
      
      <p>Teknologi AI memiliki potensi untuk mentransformasi cara kita belajar dan mengajar. Beberapa aplikasi utama meliputi:</p>
      
      <h3>1. Personalisasi Pembelajaran</h3>
      <p>AI dapat menganalisis pola belajar setiap siswa dan menyesuaikan materi pembelajaran sesuai dengan kebutuhan individual. Sistem ini dapat mengidentifikasi kelemahan dan kekuatan siswa, kemudian memberikan rekomendasi pembelajaran yang tepat.</p>
      
      <h3>2. Otomatisasi Penilaian</h3>
      <p>Dengan AI, proses penilaian dapat dilakukan secara otomatis dan real-time. Ini tidak hanya menghemat waktu guru, tetapi juga memberikan feedback yang lebih cepat kepada siswa.</p>
      
      <h3>3. Asisten Virtual untuk Pembelajaran</h3>
      <p>Chatbot dan asisten virtual dapat membantu siswa mendapatkan jawaban atas pertanyaan mereka kapan saja, memberikan dukungan pembelajaran 24/7.</p>

      <h2>Tantangan Implementasi di Indonesia</h2>
      
      <p>Meskipun potensinya besar, implementasi AI dalam pendidikan Indonesia menghadapi beberapa tantangan:</p>
      
      <ul>
        <li><strong>Kesenjangan Digital:</strong> Tidak semua daerah di Indonesia memiliki akses internet yang memadai</li>
        <li><strong>Kesiapan SDM:</strong> Perlu pelatihan intensif untuk guru dan tenaga pendidik</li>
        <li><strong>Biaya Implementasi:</strong> Investasi teknologi yang tidak sedikit</li>
        <li><strong>Regulasi dan Kebijakan:</strong> Perlu framework yang jelas dari pemerintah</li>
      </ul>

      <h2>Langkah Strategis ke Depan</h2>
      
      <p>Untuk mengoptimalkan pemanfaatan AI dalam pendidikan Indonesia, diperlukan langkah-langkah strategis:</p>
      
      <ol>
        <li>Pengembangan infrastruktur digital yang merata</li>
        <li>Program pelatihan guru berkelanjutan</li>
        <li>Kemitraan dengan industri teknologi</li>
        <li>Penelitian dan pengembangan solusi AI lokal</li>
        <li>Regulasi yang mendukung inovasi</li>
      </ol>

      <h2>Kesimpulan</h2>
      
      <p>AI dalam pendidikan bukan lagi tentang "apakah" tetapi "kapan" dan "bagaimana". Indonesia memiliki peluang besar untuk menjadi leader dalam implementasi AI pendidikan di Asia Tenggara. Dengan persiapan yang matang dan kolaborasi semua pihak, masa depan pendidikan Indonesia akan lebih cerah dan inklusif.</p>
    `,
    author: "Dr. Sarah Wijaya",
    authorId: "sarah-wijaya",
    authorAvatar: "/placeholder.svg?height=50&width=50",
    authorBio: "Pakar teknologi pendidikan dengan pengalaman 15+ tahun. Fokus pada implementasi AI dalam pembelajaran.",
    category: "Teknologi",
    publishedAt: "2 hari lalu",
    readTime: "8 menit",
    likes: 124,
    comments: 23,
    views: 1250,
    isCollaborative: false,
    tags: ["AI", "Pendidikan", "Teknologi", "Indonesia", "Inovasi"],
  }

  const handleLike = () => {
    setIsLiked(!isLiked)
  }

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked)
  }

  const handleCommentSubmit = () => {
    if (newComment.trim()) {
      const comment = {
        id: comments.length + 1,
        author: "Anda",
        authorId: "current-user",
        avatar: "/placeholder.svg?height=40&width=40",
        content: newComment,
        timestamp: "Baru saja",
        likes: 0,
        replies: [],
      }
      setComments([comment, ...comments])
      setNewComment("")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Article Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Badge variant="secondary">{article.category}</Badge>
              {article.isCollaborative && (
                <Badge variant="outline" className="text-blue-600 border-blue-600">
                  <Users className="h-3 w-3 mr-1" />
                  Kolaboratif
                </Badge>
              )}
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              {article.title}
            </h1>

            {/* Author Info */}
            <div className="flex items-center justify-between mb-6">
              <Link href={`/profile/${article.authorId}`} className="flex items-center space-x-4 hover:opacity-80">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={article.authorAvatar || "/placeholder.svg"} />
                  <AvatarFallback>{article.author[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">{article.author}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{article.authorBio}</div>
                </div>
              </Link>

              <Button variant="outline" size="sm">
                Ikuti Penulis
              </Button>
            </div>

            {/* Article Meta */}
            <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400 mb-6">
              <span className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                {article.publishedAt}
              </span>
              <span className="flex items-center">
                <Eye className="h-4 w-4 mr-1" />
                {article.readTime}
              </span>
              <span className="flex items-center">
                <Eye className="h-4 w-4 mr-1" />
                {article.views} views
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-4 mb-8">
              <Button
                variant={isLiked ? "default" : "outline"}
                size="sm"
                onClick={handleLike}
                className={isLiked ? "bg-red-500 hover:bg-red-600" : ""}
              >
                <Heart className={`h-4 w-4 mr-2 ${isLiked ? "fill-current" : ""}`} />
                {article.likes + (isLiked ? 1 : 0)}
              </Button>

              <Button variant="outline" size="sm">
                <MessageSquare className="h-4 w-4 mr-2" />
                {article.comments}
              </Button>

              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Bagikan
              </Button>

              <Button variant={isBookmarked ? "default" : "outline"} size="sm" onClick={handleBookmark}>
                <Bookmark className={`h-4 w-4 mr-2 ${isBookmarked ? "fill-current" : ""}`} />
                {isBookmarked ? "Tersimpan" : "Simpan"}
              </Button>
            </div>
          </div>

          {/* Article Content */}
          <Card className="mb-8 border-0 shadow-sm dark:bg-slate-800">
            <CardContent className="p-8">
              <div
                className="prose prose-lg max-w-none dark:prose-invert"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />
            </CardContent>
          </Card>

          {/* Tags */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-4 dark:text-white">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag, index) => (
                <Badge key={index} variant="outline" className="cursor-pointer hover:bg-blue-50">
                  #{tag}
                </Badge>
              ))}
            </div>
          </div>

          <Separator className="my-8" />

          {/* Comments Section */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-6 dark:text-white">Komentar ({comments.length})</h3>

            {/* Add Comment */}
            <Card className="mb-6 border-0 shadow-sm dark:bg-slate-800">
              <CardContent className="p-4">
                <div className="flex space-x-4">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src="/placeholder.svg?height=40&width=40" />
                    <AvatarFallback>A</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <Textarea
                      placeholder="Tulis komentar Anda..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="mb-3"
                    />
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Gunakan bahasa yang sopan dan konstruktif</span>
                      <Button onClick={handleCommentSubmit} disabled={!newComment.trim()}>
                        Kirim Komentar
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Comments List */}
            <div className="space-y-6">
              {comments.map((comment) => (
                <Card key={comment.id} className="border-0 shadow-sm dark:bg-slate-800">
                  <CardContent className="p-4">
                    <div className="flex space-x-4">
                      <Link href={`/profile/${comment.authorId}`}>
                        <Avatar className="h-10 w-10 hover:scale-105 transition-transform">
                          <AvatarImage src={comment.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{comment.author[0]}</AvatarFallback>
                        </Avatar>
                      </Link>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <Link
                              href={`/profile/${comment.authorId}`}
                              className="font-semibold text-gray-900 dark:text-white hover:text-blue-600"
                            >
                              {comment.author}
                            </Link>
                            <span className="text-sm text-gray-500">{comment.timestamp}</span>
                          </div>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>

                        <p className="text-gray-700 dark:text-gray-300 mb-3">{comment.content}</p>

                        <div className="flex items-center space-x-4">
                          <Button variant="ghost" size="sm">
                            <ThumbsUp className="h-4 w-4 mr-1" />
                            {comment.likes}
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Reply className="h-4 w-4 mr-1" />
                            Balas
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Flag className="h-4 w-4 mr-1" />
                            Laporkan
                          </Button>
                        </div>

                        {/* Replies */}
                        {comment.replies && comment.replies.length > 0 && (
                          <div className="mt-4 pl-4 border-l-2 border-gray-200 dark:border-slate-600">
                            {comment.replies.map((reply) => (
                              <div key={reply.id} className="flex space-x-3 mt-4">
                                <Link href={`/profile/${reply.authorId}`}>
                                  <Avatar className="h-8 w-8 hover:scale-105 transition-transform">
                                    <AvatarImage src={reply.avatar || "/placeholder.svg"} />
                                    <AvatarFallback>{reply.author[0]}</AvatarFallback>
                                  </Avatar>
                                </Link>
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2 mb-1">
                                    <Link
                                      href={`/profile/${reply.authorId}`}
                                      className="font-semibold text-sm text-gray-900 dark:text-white hover:text-blue-600"
                                    >
                                      {reply.author}
                                    </Link>
                                    <span className="text-xs text-gray-500">{reply.timestamp}</span>
                                  </div>
                                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">{reply.content}</p>
                                  <div className="flex items-center space-x-3">
                                    <Button variant="ghost" size="sm" className="text-xs">
                                      <ThumbsUp className="h-3 w-3 mr-1" />
                                      {reply.likes}
                                    </Button>
                                    <Button variant="ghost" size="sm" className="text-xs">
                                      <Reply className="h-3 w-3 mr-1" />
                                      Balas
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
