import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Shield, FileText, Users, AlertTriangle } from "lucide-react"
import Header from "../components/header"
import Footer from "../components/footer"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Syarat & Ketentuan</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">Terakhir diperbarui: 15 Desember 2024</p>
          </div>

          {/* Introduction */}
          <Card className="border-0 shadow-sm dark:bg-slate-800 mb-8">
            <CardHeader>
              <CardTitle className="flex items-center dark:text-white">
                <FileText className="h-6 w-6 mr-2" />
                Pendahuluan
              </CardTitle>
            </CardHeader>
            <CardContent className="prose dark:prose-invert max-w-none">
              <p>
                Selamat datang di RuangTulis. Dengan mengakses dan menggunakan platform ini, Anda menyetujui untuk
                terikat oleh syarat dan ketentuan berikut. Jika Anda tidak setuju dengan syarat ini, mohon untuk tidak
                menggunakan layanan kami.
              </p>
            </CardContent>
          </Card>

          {/* Terms Sections */}
          <div className="space-y-8">
            {/* User Accounts */}
            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center dark:text-white">
                  <Users className="h-6 w-6 mr-2" />
                  1. Akun Pengguna
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">1.1 Pendaftaran Akun</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Untuk menggunakan fitur lengkap RuangTulis, Anda harus membuat akun dengan memberikan informasi yang
                    akurat dan lengkap. Anda bertanggung jawab untuk menjaga kerahasiaan kata sandi dan semua aktivitas
                    yang terjadi di akun Anda.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">1.2 Keamanan Akun</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Anda wajib segera memberitahu kami jika mengetahui adanya penggunaan tidak sah terhadap akun Anda.
                    RuangTulis tidak bertanggung jawab atas kerugian yang timbul akibat kelalaian Anda dalam menjaga
                    keamanan akun.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">1.3 Usia Minimum</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Pengguna harus berusia minimal 13 tahun. Jika Anda berusia di bawah 18 tahun, Anda harus mendapat
                    persetujuan dari orang tua atau wali untuk menggunakan layanan ini.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Content Guidelines */}
            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center dark:text-white">
                  <Shield className="h-6 w-6 mr-2" />
                  2. Pedoman Konten
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">2.1 Konten yang Diizinkan</h4>
                  <p className="text-gray-600 dark:text-gray-300 mb-2">RuangTulis mendorong konten yang:</p>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                    <li>Informatif dan edukatif</li>
                    <li>Orisinal atau dengan atribusi yang tepat</li>
                    <li>Menggunakan bahasa yang sopan dan konstruktif</li>
                    <li>Menghormati hak cipta dan kekayaan intelektual</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">2.2 Konten yang Dilarang</h4>
                  <p className="text-gray-600 dark:text-gray-300 mb-2">Kami melarang konten yang mengandung:</p>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                    <li>Ujaran kebencian atau diskriminasi</li>
                    <li>Kekerasan atau ancaman</li>
                    <li>Spam atau konten promosi berlebihan</li>
                    <li>Informasi palsu atau menyesatkan</li>
                    <li>Pelanggaran hak cipta</li>
                    <li>Konten dewasa atau tidak pantas</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">2.3 Hak Cipta dan Kekayaan Intelektual</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Anda mempertahankan hak cipta atas konten yang Anda buat. Dengan menerbitkan di RuangTulis, Anda
                    memberikan kami lisensi non-eksklusif untuk menampilkan, mendistribusikan, dan mempromosikan konten
                    Anda di platform kami.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Collaborative Features */}
            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="dark:text-white">3. Fitur Kolaboratif</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">3.1 Artikel Kolaboratif</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Ketika berpartisipasi dalam artikel kolaboratif, semua kontributor berbagi hak dan tanggung jawab
                    atas konten. Setiap kontributor akan mendapat kredit yang sesuai dengan kontribusinya.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">3.2 Resolusi Konflik</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Dalam hal terjadi perselisihan dalam proyek kolaboratif, RuangTulis berhak untuk memediasi atau
                    mengambil tindakan yang diperlukan untuk menyelesaikan konflik.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Privacy and Data */}
            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="dark:text-white">4. Privasi dan Data</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">4.1 Pengumpulan Data</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Kami mengumpulkan dan memproses data sesuai dengan Kebijakan Privasi kami. Dengan menggunakan
                    layanan ini, Anda menyetujui praktik pengumpulan dan penggunaan data tersebut.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">4.2 Keamanan Data</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Kami berkomitmen untuk melindungi data pribadi Anda dengan menerapkan langkah-langkah keamanan yang
                    sesuai. Namun, tidak ada sistem yang 100% aman, dan Anda menggunakan layanan ini dengan risiko
                    sendiri.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Service Availability */}
            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="dark:text-white">5. Ketersediaan Layanan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">5.1 Uptime dan Pemeliharaan</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Kami berusaha menjaga layanan tetap tersedia 24/7, namun dapat melakukan pemeliharaan terjadwal atau
                    mengalami gangguan teknis. Kami akan memberikan pemberitahuan sebelumnya jika memungkinkan.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">5.2 Modifikasi Layanan</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    RuangTulis berhak untuk memodifikasi, menghentikan, atau menambah fitur layanan kapan saja dengan
                    atau tanpa pemberitahuan sebelumnya.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Termination */}
            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center dark:text-white">
                  <AlertTriangle className="h-6 w-6 mr-2" />
                  6. Penghentian Akun
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">6.1 Penghentian oleh Pengguna</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Anda dapat menghentikan akun Anda kapan saja melalui pengaturan akun. Penghentian akun akan
                    menghapus semua data pribadi, namun konten yang telah dipublikasikan mungkin tetap tersimpan.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">6.2 Penghentian oleh RuangTulis</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Kami berhak menghentikan atau menangguhkan akun yang melanggar syarat dan ketentuan ini tanpa
                    pemberitahuan sebelumnya.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Limitation of Liability */}
            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="dark:text-white">7. Batasan Tanggung Jawab</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-gray-600 dark:text-gray-300">
                    RuangTulis tidak bertanggung jawab atas kerugian langsung, tidak langsung, insidental, atau
                    konsekuensial yang timbul dari penggunaan layanan ini. Layanan disediakan "sebagaimana adanya" tanpa
                    jaminan apapun.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Changes to Terms */}
            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="dark:text-white">8. Perubahan Syarat dan Ketentuan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-gray-600 dark:text-gray-300">
                    Kami dapat mengubah syarat dan ketentuan ini dari waktu ke waktu. Perubahan akan diberitahukan
                    melalui email atau pemberitahuan di platform. Penggunaan layanan setelah perubahan dianggap sebagai
                    persetujuan terhadap syarat yang baru.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="dark:text-white">9. Kontak</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    Jika Anda memiliki pertanyaan tentang syarat dan ketentuan ini, silakan hubungi kami:
                  </p>
                  <div className="space-y-2 text-gray-600 dark:text-gray-300">
                    <p>
                      <strong>Email:</strong> legal@ruangtulis.com
                    </p>
                    <p>
                      <strong>Alamat:</strong> Jl. Teknologi No. 123, Jakarta 12345, Indonesia
                    </p>
                    <p>
                      <strong>Telepon:</strong> +62 21 1234 5678
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Separator className="my-8" />

          {/* Footer Note */}
          <div className="text-center text-sm text-gray-500 dark:text-gray-400">
            <p>
              Dengan menggunakan RuangTulis, Anda menyatakan telah membaca, memahami, dan menyetujui syarat dan
              ketentuan di atas.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
