"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Link,
  ImageIcon,
  Quote,
  Code,
  Save,
  Eye,
  Send,
  Users,
  Tag,
  Settings,
} from "lucide-react"
import Header from "../components/header"
import Footer from "../components/footer"

export default function WritePage() {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [category, setCategory] = useState("")
  const [tags, setTags] = useState<string[]>([])
  const [newTag, setNewTag] = useState("")
  const [isCollaborative, setIsCollaborative] = useState(false)
  const [isDraft, setIsDraft] = useState(true)

  const categories = [
    "Teknologi",
    "Pendidikan",
    "Ekonomi",
    "Budaya",
    "Lingkungan",
    "Kesehatan",
    "Politik",
    "Olahraga",
    "Seni",
    "Lainnya",
  ]

  const handleAddTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()])
      setNewTag("")
    }
  }

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove))
  }

  const handleSave = () => {
    // Save as draft logic
    console.log("Saving draft...")
  }

  const handlePreview = () => {
    // Preview logic
    console.log("Opening preview...")
  }

  const handlePublish = () => {
    // Publish logic
    console.log("Publishing article...")
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Tulis Artikel</h1>
              <p className="text-gray-600 dark:text-gray-400">Bagikan ide dan pengetahuan Anda dengan komunitas</p>
            </div>

            <div className="flex items-center space-x-3">
              <Button onClick={handlePublish} className="bg-blue-600 hover:bg-blue-700">
                <Send className="h-4 w-4 mr-2" />
                Publikasikan
              </Button>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Editor */}
            <div className="lg:col-span-2 space-y-6">
              {/* Title */}
              <Card className="border-0 shadow-sm dark:bg-slate-800">
                <CardContent className="p-6">
                  <Input
                    placeholder="Judul artikel yang menarik..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="text-2xl font-bold border-0 p-0 focus-visible:ring-0 placeholder:text-gray-400"
                  />
                </CardContent>
              </Card>

              {/* Toolbar */}
              <Card className="border-0 shadow-sm dark:bg-slate-800">
                <CardContent className="p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Bold className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Italic className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Underline className="h-4 w-4" />
                    </Button>
                    <Separator orientation="vertical" className="h-6" />
                    <Button variant="ghost" size="sm">
                      <List className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <ListOrdered className="h-4 w-4" />
                    </Button>
                    <Separator orientation="vertical" className="h-6" />
                    <Button variant="ghost" size="sm">
                      <Link className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <ImageIcon className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Quote className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Code className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Content Editor */}
              <Card className="border-0 shadow-sm dark:bg-slate-800">
                <CardContent className="p-6">
                  <Textarea
                    placeholder="Mulai menulis artikel Anda di sini..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="min-h-[500px] border-0 p-0 focus-visible:ring-0 resize-none text-base leading-relaxed"
                  />
                </CardContent>
              </Card>

              {/* Collaborative Section */}
              {isCollaborative && (
                <Card className="border-0 shadow-sm dark:bg-slate-800 border-blue-200 dark:border-blue-800">
                  <CardHeader>
                    <CardTitle className="flex items-center text-blue-600">
                      <Users className="h-5 w-5 mr-2" />
                      Mode Kolaboratif
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      Artikel ini dapat diedit oleh kontributor lain. Anda dapat mengundang penulis lain untuk
                      berkolaborasi.
                    </p>
                    <div className="space-y-3">
                      <Input placeholder="Undang kontributor (email atau username)" />
                      <Button variant="outline" size="sm">
                        Kirim Undangan
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Article Settings */}
              <Card className="border-0 shadow-sm dark:bg-slate-800">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Settings className="h-5 w-5 mr-2" />
                    Pengaturan Artikel
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Category */}
                  <div>
                    <Label className="text-sm font-medium">Kategori</Label>
                    <Select value={category} onValueChange={setCategory}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Pilih kategori" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((cat) => (
                          <SelectItem key={cat} value={cat.toLowerCase()}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Writing Tips */}
              <Card className="border-0 shadow-sm dark:bg-slate-800">
                <CardHeader>
                  <CardTitle className="text-lg">Tips Menulis</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <li>• Gunakan judul yang menarik dan deskriptif</li>
                    <li>• Buat paragraf pembuka yang engaging</li>
                    <li>• Gunakan subjudul untuk memecah konten</li>
                    <li>• Sertakan contoh dan data yang relevan</li>
                    <li>• Akhiri dengan kesimpulan yang kuat</li>
                    <li>• Proofread sebelum publikasi</li>
                  </ul>
                </CardContent>
              </Card>

              {/* Community Guidelines */}
              <Card className="border-0 shadow-sm dark:bg-slate-800">
                <CardHeader>
                  <CardTitle className="text-lg">Panduan Komunitas</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <li>• Hormati hak cipta dan sumber</li>
                    <li>• Gunakan bahasa yang sopan</li>
                    <li>• Hindari konten yang menyinggung</li>
                    <li>• Berikan informasi yang akurat</li>
                    <li>• Dukung diskusi yang konstruktif</li>
                  </ul>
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
