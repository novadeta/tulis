import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { HelpCircle, BookOpen, Users, MessageSquare, Mail, Search, Shield, Settings } from "lucide-react"
import Link from "next/link"
import Header from "../components/header"
import Footer from "../components/footer"

export default function HelpPage() {
  const helpCategories = [
    {
      icon: <BookOpen className="h-6 w-6" />,
      title: "Menulis Artikel",
      description: "Panduan lengkap untuk menulis dan menerbitkan artikel",
      articles: 12,
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Kolaborasi",
      description: "Cara berkolaborasi dengan penulis lain",
      articles: 8,
    },
    {
      icon: <Settings className="h-6 w-6" />,
      title: "Pengaturan Akun",
      description: "Kelola profil dan preferensi akun Anda",
      articles: 6,
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Keamanan & Privasi",
      description: "Menjaga keamanan akun dan data pribadi",
      articles: 5,
    },
  ]

  const faqs = [
    {
      question: "Bagaimana cara memulai menulis artikel di RuangTulis?",
      answer:
        "Untuk memulai menulis, klik tombol 'Tulis' di header atau dashboard. Anda akan diarahkan ke editor artikel yang dilengkapi dengan berbagai fitur formatting. Pastikan Anda sudah login terlebih dahulu.",
    },
    {
      question: "Apa itu artikel kolaboratif dan bagaimana cara bergabung?",
      answer:
        "Artikel kolaboratif adalah artikel yang ditulis bersama oleh beberapa penulis. Anda dapat bergabung dengan proyek kolaboratif yang sudah ada di halaman Kolaboratif atau membuat proyek baru. Setiap kontributor akan mendapat kredit dalam artikel yang dipublikasikan.",
    },
    {
      question: "Bagaimana sistem komentar bekerja?",
      answer:
        "Setiap artikel memiliki sistem komentar yang memungkinkan diskusi konstruktif. Anda dapat memberikan komentar, membalas komentar lain, dan memberikan like. Pastikan untuk menggunakan bahasa yang sopan dan konstruktif.",
    },
    {
      question: "Bisakah saya mengedit artikel setelah dipublikasikan?",
      answer:
        "Ya, Anda dapat mengedit artikel yang sudah dipublikasikan. Perubahan akan ditandai dengan timestamp 'terakhir diupdate'. Untuk artikel kolaboratif, semua kontributor dapat melakukan edit.",
    },
    {
      question: "Bagaimana cara mengikuti penulis favorit?",
      answer:
        "Klik tombol 'Ikuti' di profil penulis yang ingin Anda ikuti. Anda akan mendapat notifikasi ketika mereka menerbitkan artikel baru. Anda dapat melihat daftar penulis yang Anda ikuti di halaman profil.",
    },
    {
      question: "Apa kebijakan konten di RuangTulis?",
      answer:
        "RuangTulis mendorong konten yang berkualitas, informatif, dan konstruktif. Kami tidak mengizinkan konten yang mengandung ujaran kebencian, spam, atau melanggar hak cipta. Silakan baca Panduan Komunitas untuk detail lengkap.",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Pusat Bantuan</h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
              Temukan jawaban untuk pertanyaan Anda tentang RuangTulis
            </p>

            {/* Search */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input placeholder="Cari bantuan..." className="pl-12 h-12" />
            </div>
          </div>

          {/* Help Categories */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {helpCategories.map((category, index) => (
              <Card
                key={index}
                className="border-0 shadow-sm dark:bg-slate-800 hover:shadow-md transition-shadow cursor-pointer"
              >
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg text-blue-600 dark:text-blue-400">
                      {category.icon}
                    </div>
                    <div>
                      <CardTitle className="dark:text-white">{category.title}</CardTitle>
                      <CardDescription>{category.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">{category.articles} artikel</Badge>
                    <Button variant="outline" size="sm">
                      Lihat Artikel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* FAQ Section */}
          <Card className="border-0 shadow-sm dark:bg-slate-800 mb-12">
            <CardHeader>
              <CardTitle className="flex items-center dark:text-white">
                <HelpCircle className="h-6 w-6 mr-2" />
                Pertanyaan yang Sering Diajukan
              </CardTitle>
              <CardDescription>Jawaban untuk pertanyaan yang paling sering ditanyakan</CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left dark:text-white">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-gray-600 dark:text-gray-300">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* Contact Support */}
          <Card className="border-0 shadow-sm dark:bg-slate-800">
            <CardHeader>
              <CardTitle className="flex items-center dark:text-white">
                <MessageSquare className="h-6 w-6 mr-2" />
                Masih Butuh Bantuan?
              </CardTitle>
              <CardDescription>Hubungi tim support kami jika Anda tidak menemukan jawaban yang dicari</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                {/* Contact Form */}
                <div>
                  <h3 className="font-semibold mb-4 dark:text-white">Kirim Pesan</h3>
                  <form className="space-y-4">
                    <div>
                      <Input placeholder="Subjek" />
                    </div>
                    <div>
                      <Textarea placeholder="Jelaskan masalah atau pertanyaan Anda..." className="min-h-[120px]" />
                    </div>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                      <Mail className="h-4 w-4 mr-2" />
                      Kirim Pesan
                    </Button>
                  </form>
                </div>

                {/* Contact Info */}
                <div>
                  <h3 className="font-semibold mb-4 dark:text-white">Kontak Lainnya</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Mail className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium dark:text-white">Email Support</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">support@ruangtulis.com</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <MessageSquare className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="font-medium dark:text-white">Live Chat</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Senin - Jumat, 09:00 - 17:00 WIB</p>
                      </div>
                    </div>

                    <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                      <p className="text-sm text-blue-800 dark:text-blue-200">
                        <strong>Tips:</strong> Untuk respon yang lebih cepat, sertakan screenshot atau detail spesifik
                        tentang masalah yang Anda alami.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Links */}
          <div className="mt-12 text-center">
            <h3 className="text-lg font-semibold mb-4 dark:text-white">Link Berguna</h3>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="outline" asChild>
                <Link href="/terms">Syarat & Ketentuan</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/privacy">Kebijakan Privasi</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/community-guidelines">Panduan Komunitas</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/write">Mulai Menulis</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
