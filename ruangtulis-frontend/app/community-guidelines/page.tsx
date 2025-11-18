import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Heart, Users, Shield, MessageSquare, BookOpen, AlertTriangle, CheckCircle, XCircle } from "lucide-react"
import Header from "../components/header"
import Footer from "../components/footer"

export default function CommunityGuidelinesPage() {
  const guidelines = [
    {
      icon: <Heart className="h-6 w-6 text-red-500" />,
      title: "Hormati Sesama",
      description: "Perlakukan semua anggota komunitas dengan hormat dan kebaikan",
      dos: [
        "Gunakan bahasa yang sopan dan konstruktif",
        "Hargai perbedaan pendapat dan perspektif",
        "Berikan kritik yang membangun",
        "Dukung penulis pemula dengan encouragement",
      ],
      donts: [
        "Menggunakan bahasa kasar atau menyinggung",
        "Melakukan serangan personal",
        "Diskriminasi berdasarkan ras, agama, gender, dll",
        "Bullying atau intimidasi",
      ],
    },
    {
      icon: <BookOpen className="h-6 w-6 text-blue-500" />,
      title: "Konten Berkualitas",
      description: "Ciptakan dan bagikan konten yang informatif dan bermanfaat",
      dos: [
        "Tulis artikel yang informatif dan well-researched",
        "Sertakan sumber yang kredibel",
        "Gunakan tata bahasa yang baik dan benar",
        "Berikan value kepada pembaca",
      ],
      donts: [
        "Menyebarkan informasi palsu atau hoax",
        "Plagiarisme atau copy-paste tanpa atribusi",
        "Spam atau konten promosi berlebihan",
        "Clickbait atau judul menyesatkan",
      ],
    },
    {
      icon: <Users className="h-6 w-6 text-green-500" />,
      title: "Kolaborasi Positif",
      description: "Bekerja sama dengan baik dalam proyek kolaboratif",
      dos: [
        "Komunikasi yang jelas dan terbuka",
        "Menghormati kontribusi setiap anggota",
        "Memberikan feedback yang konstruktif",
        "Menyelesaikan konflik dengan dewasa",
      ],
      donts: [
        "Mendominasi diskusi atau keputusan",
        "Mengabaikan kontribusi orang lain",
        "Meninggalkan proyek tanpa pemberitahuan",
        "Mengklaim kredit yang bukan haknya",
      ],
    },
    {
      icon: <MessageSquare className="h-6 w-6 text-purple-500" />,
      title: "Diskusi Sehat",
      description: "Berpartisipasi dalam diskusi yang produktif dan bermakna",
      dos: [
        "Baca artikel dengan seksama sebelum berkomentar",
        "Berikan komentar yang relevan dan thoughtful",
        "Dukung argumen dengan fakta atau pengalaman",
        "Akui ketika Anda salah atau tidak tahu",
      ],
      donts: [
        "Komentar yang tidak relevan atau off-topic",
        "Flame wars atau perdebatan yang tidak produktif",
        "Trolling atau provokasi",
        "Spam komentar yang sama berulang-ulang",
      ],
    },
  ]

  const violations = [
    {
      level: "Ringan",
      color: "yellow",
      examples: ["Komentar off-topic", "Minor spam", "Bahasa kurang sopan"],
      consequences: ["Peringatan", "Penghapusan konten", "Pembatasan sementara"],
    },
    {
      level: "Sedang",
      color: "orange",
      examples: ["Plagiarisme", "Harassment ringan", "Misinformasi"],
      consequences: ["Suspend akun 7-30 hari", "Penghapusan artikel", "Pembatasan fitur"],
    },
    {
      level: "Berat",
      color: "red",
      examples: ["Hate speech", "Doxxing", "Ancaman kekerasan"],
      consequences: ["Suspend permanen", "Pelaporan ke otoritas", "Blacklist IP"],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Panduan Komunitas</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Aturan dan nilai-nilai yang membuat RuangTulis menjadi tempat yang aman dan produktif untuk semua
            </p>
          </div>

          {/* Mission Statement */}
          <Card className="border-0 shadow-sm dark:bg-slate-800 mb-8">
            <CardHeader>
              <CardTitle className="flex items-center dark:text-white">
                <Shield className="h-6 w-6 mr-2" />
                Misi Komunitas Kami
              </CardTitle>
            </CardHeader>
            <CardContent className="prose dark:prose-invert max-w-none">
              <p>
                RuangTulis berkomitmen untuk menciptakan lingkungan yang inklusif, aman, dan mendukung bagi semua
                penulis dan pembaca. Kami percaya bahwa dengan saling menghormati dan berkolaborasi, kita dapat
                menciptakan konten berkualitas tinggi yang bermanfaat bagi masyarakat luas.
              </p>
            </CardContent>
          </Card>

          {/* Core Guidelines */}
          <div className="space-y-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center">Pedoman Utama</h2>

            {guidelines.map((guideline, index) => (
              <Card key={index} className="border-0 shadow-sm dark:bg-slate-800">
                <CardHeader>
                  <CardTitle className="flex items-center dark:text-white">
                    {guideline.icon}
                    <span className="ml-3">{guideline.title}</span>
                  </CardTitle>
                  <p className="text-gray-600 dark:text-gray-400">{guideline.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Do's */}
                    <div>
                      <h4 className="font-semibold text-green-700 dark:text-green-400 mb-3 flex items-center">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Yang Harus Dilakukan
                      </h4>
                      <ul className="space-y-2">
                        {guideline.dos.map((item, idx) => (
                          <li key={idx} className="text-sm text-gray-600 dark:text-gray-300 flex items-start">
                            <span className="text-green-500 mr-2">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Don'ts */}
                    <div>
                      <h4 className="font-semibold text-red-700 dark:text-red-400 mb-3 flex items-center">
                        <XCircle className="h-4 w-4 mr-2" />
                        Yang Tidak Boleh Dilakukan
                      </h4>
                      <ul className="space-y-2">
                        {guideline.donts.map((item, idx) => (
                          <li key={idx} className="text-sm text-gray-600 dark:text-gray-300 flex items-start">
                            <span className="text-red-500 mr-2">•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Content Standards */}
          <Card className="border-0 shadow-sm dark:bg-slate-800 mb-8">
            <CardHeader>
              <CardTitle className="dark:text-white">Standar Konten</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-semibold mb-3 dark:text-white">Konten yang Dianjurkan</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Badge variant="outline" className="text-green-600 border-green-600">
                      Edukatif
                    </Badge>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Artikel yang memberikan pengetahuan baru</p>
                  </div>
                  <div className="space-y-2">
                    <Badge variant="outline" className="text-blue-600 border-blue-600">
                      Inspiratif
                    </Badge>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Cerita yang memotivasi dan menginspirasi</p>
                  </div>
                  <div className="space-y-2">
                    <Badge variant="outline" className="text-purple-600 border-purple-600">
                      Analitis
                    </Badge>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Analisis mendalam tentang topik tertentu</p>
                  </div>
                  <div className="space-y-2">
                    <Badge variant="outline" className="text-orange-600 border-orange-600">
                      Praktis
                    </Badge>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Panduan dan tutorial yang berguna</p>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-semibold mb-3 dark:text-white">Konten yang Dilarang</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Badge variant="destructive">Hate Speech</Badge>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Ujaran kebencian terhadap individu/kelompok
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Badge variant="destructive">Misinformasi</Badge>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Informasi palsu atau menyesatkan</p>
                  </div>
                  <div className="space-y-2">
                    <Badge variant="destructive">Spam</Badge>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Konten promosi berlebihan atau tidak relevan
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Badge variant="destructive">Plagiarisme</Badge>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Menyalin konten tanpa atribusi yang tepat
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Violation Levels */}
          <Card className="border-0 shadow-sm dark:bg-slate-800 mb-8">
            <CardHeader>
              <CardTitle className="flex items-center dark:text-white">
                <AlertTriangle className="h-6 w-6 mr-2" />
                Tingkat Pelanggaran dan Konsekuensi
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {violations.map((violation, index) => (
                  <div key={index} className="border rounded-lg p-4 dark:border-slate-600">
                    <div className="flex items-center mb-3">
                      <Badge
                        variant={
                          violation.color === "yellow"
                            ? "secondary"
                            : violation.color === "orange"
                              ? "outline"
                              : "destructive"
                        }
                        className="mr-3"
                      >
                        {violation.level}
                      </Badge>
                      <h4 className="font-semibold dark:text-white">Pelanggaran {violation.level}</h4>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h5 className="font-medium mb-2 dark:text-white">Contoh:</h5>
                        <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                          {violation.examples.map((example, idx) => (
                            <li key={idx}>• {example}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h5 className="font-medium mb-2 dark:text-white">Konsekuensi:</h5>
                        <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
                          {violation.consequences.map((consequence, idx) => (
                            <li key={idx}>• {consequence}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Reporting */}
          <Card className="border-0 shadow-sm dark:bg-slate-800 mb-8">
            <CardHeader>
              <CardTitle className="dark:text-white">Melaporkan Pelanggaran</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600 dark:text-gray-300">
                Jika Anda menemukan konten atau perilaku yang melanggar panduan komunitas, silakan laporkan melalui:
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                  <h4 className="font-semibold mb-2 dark:text-white">Laporan Cepat</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    Gunakan tombol "Laporkan" yang tersedia di setiap artikel dan komentar
                  </p>
                  <Badge variant="outline">Respons: 1-24 jam</Badge>
                </div>

                <div className="p-4 bg-red-50 dark:bg-red-950/20 rounded-lg">
                  <h4 className="font-semibold mb-2 dark:text-white">Laporan Serius</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    Email ke report@ruangtulis.com untuk pelanggaran berat
                  </p>
                  <Badge variant="outline">Respons: Segera</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Appeal Process */}
          <Card className="border-0 shadow-sm dark:bg-slate-800">
            <CardHeader>
              <CardTitle className="dark:text-white">Proses Banding</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600 dark:text-gray-300">
                Jika Anda merasa tindakan moderasi terhadap akun Anda tidak adil, Anda dapat mengajukan banding:
              </p>

              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-sm font-semibold text-blue-600 dark:text-blue-400">
                    1
                  </div>
                  <div>
                    <h4 className="font-medium dark:text-white">Kirim Email Banding</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Kirim email ke appeals@ruangtulis.com dengan detail lengkap
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-sm font-semibold text-blue-600 dark:text-blue-400">
                    2
                  </div>
                  <div>
                    <h4 className="font-medium dark:text-white">Review Tim</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Tim moderasi akan meninjau kasus Anda dalam 3-5 hari kerja
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-sm font-semibold text-blue-600 dark:text-blue-400">
                    3
                  </div>
                  <div>
                    <h4 className="font-medium dark:text-white">Keputusan Final</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Anda akan menerima keputusan final melalui email
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Separator className="my-8" />

          {/* Footer Note */}
          <div className="text-center text-sm text-gray-500 dark:text-gray-400">
            <p className="mb-2">
              Panduan ini dapat berubah sewaktu-waktu. Perubahan akan diberitahukan kepada komunitas.
            </p>
            <p>Terima kasih telah membantu menjaga RuangTulis sebagai tempat yang aman dan produktif untuk semua! 🙏</p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
