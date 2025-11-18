"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { PenTool, Mail, RefreshCw, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function VerifyEmailPage() {
  const [isResending, setIsResending] = useState(false)
  const [resendSuccess, setResendSuccess] = useState(false)

  const handleResend = async () => {
    setIsResending(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setResendSuccess(true)
      setTimeout(() => setResendSuccess(false), 3000)
    } catch (err) {
      console.error("Failed to resend email")
    } finally {
      setIsResending(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2">
            <div className="bg-blue-600 text-white p-3 rounded-lg">
              <PenTool className="h-6 w-6" />
            </div>
            <span className="text-2xl font-bold text-gray-900 dark:text-white">RuangTulis</span>
          </Link>
        </div>

        <Card className="border-0 shadow-xl dark:bg-slate-800">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
              <Mail className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <CardTitle className="text-2xl font-bold dark:text-white">Verifikasi Email Anda</CardTitle>
            <CardDescription>
              Kami telah mengirimkan link verifikasi ke email Anda. Silakan cek inbox dan folder spam.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  Klik link verifikasi dalam email untuk mengaktifkan akun Anda dan mulai menggunakan RuangTulis.
                </AlertDescription>
              </Alert>

              {resendSuccess && (
                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription className="text-green-600">
                    Email verifikasi berhasil dikirim ulang!
                  </AlertDescription>
                </Alert>
              )}

              <div className="space-y-3">
                <Button variant="outline" className="w-full" onClick={handleResend} disabled={isResending}>
                  {isResending ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Mengirim Ulang...
                    </>
                  ) : (
                    <>
                      <Mail className="h-4 w-4 mr-2" />
                      Kirim Ulang Email
                    </>
                  )}
                </Button>

                <Button className="w-full bg-blue-600 hover:bg-blue-700" asChild>
                  <Link href="/auth/login">Kembali ke Login</Link>
                </Button>
              </div>

              <div className="text-center text-sm text-gray-500">
                <p>Tidak menerima email? Periksa folder spam atau coba kirim ulang.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
