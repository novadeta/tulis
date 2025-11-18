import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PenTool, Twitter, Instagram, Facebook, Mail } from "lucide-react"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-slate-950 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <PenTool className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold">RuangTulis</span>
            </div>
            <p className="text-gray-400 text-sm">
              Platform penulisan digital yang menghubungkan penulis dan pembaca dalam komunitas literasi yang inklusif.
            </p>
            <div className="flex space-x-3">
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                <Facebook className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Jelajahi</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/articles" className="text-gray-400 hover:text-white transition-colors">
                  Artikel Terbaru
                </Link>
              </li>
              <li>
                <Link href="/trending" className="text-gray-400 hover:text-white transition-colors">
                  Trending
                </Link>
              </li>
              <li>
                <Link href="/collaborative" className="text-gray-400 hover:text-white transition-colors">
                  Artikel Kolaboratif
                </Link>
              </li>
              <li>
                <Link href="/writers" className="text-gray-400 hover:text-white transition-colors">
                  Penulis Populer
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold mb-4">Kategori</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/category/teknologi" className="text-gray-400 hover:text-white transition-colors">
                  Teknologi
                </Link>
              </li>
              <li>
                <Link href="/category/budaya" className="text-gray-400 hover:text-white transition-colors">
                  Budaya
                </Link>
              </li>
              <li>
                <Link href="/category/ekonomi" className="text-gray-400 hover:text-white transition-colors">
                  Ekonomi
                </Link>
              </li>
              <li>
                <Link href="/category/pendidikan" className="text-gray-400 hover:text-white transition-colors">
                  Pendidikan
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold mb-4">Berlangganan</h3>
            <p className="text-gray-400 text-sm mb-4">Dapatkan artikel terbaru langsung di email Anda.</p>
            <div className="space-y-2">
              <Input
                placeholder="Email Anda"
                className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400"
              />
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                <Mail className="h-4 w-4 mr-2" />
                Berlangganan
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">© 2024 RuangTulis. Semua hak dilindungi.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">
              Kebijakan Privasi
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">
              Syarat & Ketentuan
            </Link>
            <Link href="/help" className="text-gray-400 hover:text-white text-sm transition-colors">
              Bantuan
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
