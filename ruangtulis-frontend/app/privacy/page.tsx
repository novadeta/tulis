import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Shield, Eye, Database, Cookie, UserCheck, Settings } from "lucide-react"
import Header from "../components/header"
import Footer from "../components/footer"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Kebijakan Privasi</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">Terakhir diperbarui: 15 Desember 2024</p>
          </div>

          {/* Introduction */}
          <Card className="border-0 shadow-sm dark:bg-slate-800 mb-8">
            <CardHeader>
              <CardTitle className="flex items-center dark:text-white">
                <Shield className="h-6 w-6 mr-2" />
                Komitmen Privasi Kami
              </CardTitle>
            </CardHeader>
            <CardContent className="prose dark:prose-invert max-w-none">
              <p>
                Di RuangTulis, kami menghargai dan melindungi privasi Anda. Kebijakan privasi ini menjelaskan bagaimana
                kami mengumpulkan, menggunakan, dan melindungi informasi pribadi Anda ketika menggunakan platform kami.
              </p>
            </CardContent>
          </Card>

          {/* Privacy Sections */}
          <div className="space-y-8">
            {/* Information We Collect */}
            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center dark:text-white">
                  <Database className="h-6 w-6 mr-2" />
                  1. Informasi yang Kami Kumpulkan
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">1.1 Informasi yang Anda Berikan</h4>
                  <p className="text-gray-600 dark:text-gray-300 mb-2">
                    Kami mengumpulkan informasi yang Anda berikan secara langsung, termasuk:
                  </p>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                    <li>Nama lengkap dan informasi profil</li>
                    <li>Alamat email dan kata sandi</li>
                    <li>Bio, foto profil, dan informasi kontak</li>
                    <li>Konten artikel dan komentar yang Anda tulis</li>
                    <li>Preferensi dan pengaturan akun</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">1.2 Informasi yang Dikumpulkan Otomatis</h4>
                  <p className="text-gray-600 dark:text-gray-300 mb-2">
                    Ketika Anda menggunakan platform kami, kami secara otomatis mengumpulkan:
                  </p>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                    <li>Alamat IP dan informasi perangkat</li>
                    <li>Data penggunaan dan aktivitas di platform</li>
                    <li>Informasi browser dan sistem operasi</li>
                    <li>Waktu dan durasi kunjungan</li>
                    <li>Halaman yang dikunjungi dan interaksi</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">1.3 Informasi dari Pihak Ketiga</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Jika Anda mendaftar menggunakan akun media sosial (Google, Facebook), kami menerima informasi dasar
                    profil sesuai dengan izin yang Anda berikan.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* How We Use Information */}
            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center dark:text-white">
                  <Settings className="h-6 w-6 mr-2" />
                  2. Cara Kami Menggunakan Informasi
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">2.1 Penyediaan Layanan</h4>
                  <p className="text-gray-600 dark:text-gray-300 mb-2">Kami menggunakan informasi Anda untuk:</p>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                    <li>Membuat dan mengelola akun Anda</li>
                    <li>Menyediakan fitur penulisan dan kolaborasi</li>
                    <li>Memfasilitasi interaksi dengan pengguna lain</li>
                    <li>Menampilkan konten yang relevan</li>
                    <li>Memberikan dukungan pelanggan</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">2.2 Komunikasi</h4>
                  <p className="text-gray-600 dark:text-gray-300 mb-2">Kami dapat menghubungi Anda untuk:</p>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                    <li>Notifikasi tentang aktivitas akun</li>
                    <li>Update layanan dan fitur baru</li>
                    <li>Newsletter dan konten edukatif (opsional)</li>
                    <li>Informasi keamanan dan kebijakan</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">2.3 Peningkatan Layanan</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Kami menganalisis data penggunaan untuk memahami bagaimana platform digunakan dan meningkatkan fitur
                    serta pengalaman pengguna.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Information Sharing */}
            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center dark:text-white">
                  <UserCheck className="h-6 w-6 mr-2" />
                  3. Berbagi Informasi
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">3.1 Informasi Publik</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Profil, artikel, dan komentar yang Anda publikasikan akan terlihat oleh pengguna lain sesuai dengan
                    pengaturan privasi yang Anda pilih.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">3.2 Pihak Ketiga</h4>
                  <p className="text-gray-600 dark:text-gray-300 mb-2">
                    Kami tidak menjual informasi pribadi Anda. Kami hanya berbagi informasi dengan:
                  </p>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                    <li>Penyedia layanan yang membantu operasional platform</li>
                    <li>Otoritas hukum jika diwajibkan oleh hukum</li>
                    <li>Pihak lain dengan persetujuan eksplisit Anda</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">3.3 Transfer Bisnis</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Dalam hal merger, akuisisi, atau penjualan aset, informasi pengguna dapat ditransfer sebagai bagian
                    dari transaksi tersebut.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Data Security */}
            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center dark:text-white">
                  <Shield className="h-6 w-6 mr-2" />
                  4. Keamanan Data
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">4.1 Langkah Keamanan</h4>
                  <p className="text-gray-600 dark:text-gray-300 mb-2">
                    Kami menerapkan berbagai langkah keamanan untuk melindungi data Anda:
                  </p>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                    <li>Enkripsi data saat transit dan penyimpanan</li>
                    <li>Autentikasi dua faktor (opsional)</li>
                    <li>Monitoring keamanan 24/7</li>
                    <li>Akses terbatas pada data sensitif</li>
                    <li>Audit keamanan berkala</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">4.2 Retensi Data</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Kami menyimpan data pribadi Anda selama akun aktif atau seperlunya untuk menyediakan layanan. Data
                    akan dihapus sesuai permintaan atau ketika tidak lagi diperlukan.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Cookies and Tracking */}
            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center dark:text-white">
                  <Cookie className="h-6 w-6 mr-2" />
                  5. Cookies dan Teknologi Pelacakan
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">5.1 Penggunaan Cookies</h4>
                  <p className="text-gray-600 dark:text-gray-300 mb-2">Kami menggunakan cookies untuk:</p>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                    <li>Menjaga sesi login Anda</li>
                    <li>Mengingat preferensi dan pengaturan</li>
                    <li>Menganalisis penggunaan platform</li>
                    <li>Meningkatkan keamanan</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">5.2 Kontrol Cookies</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Anda dapat mengontrol cookies melalui pengaturan browser. Namun, menonaktifkan cookies tertentu
                    dapat mempengaruhi fungsionalitas platform.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Your Rights */}
            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center dark:text-white">
                  <Eye className="h-6 w-6 mr-2" />
                  6. Hak Anda
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">6.1 Akses dan Kontrol Data</h4>
                  <p className="text-gray-600 dark:text-gray-300 mb-2">Anda memiliki hak untuk:</p>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                    <li>Mengakses dan mendownload data pribadi Anda</li>
                    <li>Memperbarui atau mengoreksi informasi</li>
                    <li>Menghapus akun dan data pribadi</li>
                    <li>Membatasi pemrosesan data tertentu</li>
                    <li>Memindahkan data ke platform lain</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2 dark:text-white">6.2 Cara Menggunakan Hak</h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    Untuk menggunakan hak-hak di atas, Anda dapat mengakses pengaturan akun atau menghubungi kami
                    melalui email privacy@ruangtulis.com.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Children's Privacy */}
            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="dark:text-white">7. Privasi Anak</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-gray-600 dark:text-gray-300">
                    Platform kami tidak ditujukan untuk anak di bawah 13 tahun. Kami tidak secara sengaja mengumpulkan
                    informasi pribadi dari anak-anak. Jika Anda mengetahui bahwa anak Anda memberikan informasi pribadi
                    kepada kami, silakan hubungi kami untuk menghapus informasi tersebut.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* International Transfers */}
            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="dark:text-white">8. Transfer Data Internasional</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-gray-600 dark:text-gray-300">
                    Data Anda dapat diproses di server yang berlokasi di luar Indonesia. Kami memastikan bahwa transfer
                    data dilakukan dengan perlindungan yang memadai sesuai dengan standar internasional.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Changes to Privacy Policy */}
            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="dark:text-white">9. Perubahan Kebijakan Privasi</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-gray-600 dark:text-gray-300">
                    Kami dapat memperbarui kebijakan privasi ini dari waktu ke waktu. Perubahan signifikan akan
                    diberitahukan melalui email atau pemberitahuan di platform. Kami mendorong Anda untuk meninjau
                    kebijakan ini secara berkala.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card className="border-0 shadow-sm dark:bg-slate-800">
              <CardHeader>
                <CardTitle className="dark:text-white">10. Hubungi Kami</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    Jika Anda memiliki pertanyaan tentang kebijakan privasi ini atau ingin menggunakan hak privasi Anda,
                    silakan hubungi kami:
                  </p>
                  <div className="space-y-2 text-gray-600 dark:text-gray-300">
                    <p>
                      <strong>Email:</strong> privacy@ruangtulis.com
                    </p>
                    <p>
                      <strong>Data Protection Officer:</strong> dpo@ruangtulis.com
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
            <p>Dengan menggunakan RuangTulis, Anda menyatakan telah membaca dan memahami kebijakan privasi ini.</p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
