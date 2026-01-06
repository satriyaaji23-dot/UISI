"use client"

import { useBooking } from "@/context/BookingContext"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/AuthContext"
import { LayoutDashboard, Calendar, ClipboardCheck, History, LogOut } from "lucide-react"

export default function AdminHistoryPage() {
    const { bookings } = useBooking()
    const router = useRouter()
    const { logout } = useAuth()

    // Filter for completed bookings (Approved or Rejected)
    const historyBookings = bookings
        .filter(b => b.status !== "Menunggu")
        .sort((a, b) => {
            // Sort by date/time descending (newest first)
            const dateA = new Date(`${a.date}T${a.time}`)
            const dateB = new Date(`${b.date}T${b.time}`)
            return dateB.getTime() - dateA.getTime()
        })

    return (
        <div className="max-w-6xl mx-auto pt-4 p-4">
            {/* Navigation Bar */}
            <div className="flex items-center justify-between border-b pb-4 mb-6">
                <div className="flex gap-2 overflow-x-auto pb-1">
                    <Button
                        variant="ghost"
                        onClick={() => router.push("/dashboard")}
                        className="rounded-full gap-2"
                    >
                        <LayoutDashboard className="w-4 h-4" />
                        Dashboard
                    </Button>
                    <div className="w-px h-8 bg-border mx-2 self-center" />
                    <Button
                        variant="ghost"
                        onClick={() => router.push("/dashboard?view=jadwal")}
                        className="rounded-full gap-2"
                    >
                        <Calendar className="w-4 h-4" />
                        Jadwal Ruangan
                    </Button>
                    <Button
                        variant="ghost"
                        onClick={() => router.push("/dashboard?view=approval")}
                        className="rounded-full gap-2"
                    >
                        <ClipboardCheck className="w-4 h-4" />
                        Daftar Persetujuan
                    </Button>
                    <Button
                        variant="default"
                        className="rounded-full gap-2 bg-blue-800 hover:bg-blue-900 text-white shadow-sm"
                    >
                        <History className="w-4 h-4 text-white" />
                        Riwayat Peminjaman
                    </Button>
                </div>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={logout}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50 gap-2"
                >
                    <LogOut className="w-4 h-4" />
                    Logout
                </Button>
            </div>

            <div className="space-y-6">
                <div>
                    <h2 className="text-xl font-semibold mb-4">Semua Riwayat Peminjaman</h2>
                </div>

                {historyBookings.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground bg-slate-50 rounded-lg border border-dashed">
                        Belum ada riwayat peminjaman yang selesai.
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {historyBookings.map(booking => (
                            <Card key={booking.id}>
                                <CardHeader className="pb-2">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <CardTitle className="text-base">{booking.room}</CardTitle>
                                            <div className="text-sm text-muted-foreground">
                                                {booking.date} | {booking.time}
                                            </div>
                                        </div>
                                        <Badge variant={booking.status === "Disetujui" ? "default" : "destructive"}>
                                            {booking.status}
                                        </Badge>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                                        <div className="space-y-1">
                                            <div><span className="font-medium">Peminjam:</span> {booking.user}</div>
                                            {booking.organisasi && (
                                                <div>
                                                    <span className="font-medium">
                                                        {booking.tipePeminjam === "ukm" ? "Asal UKM:" : "Asal Himpunan:"}
                                                    </span>{" "}
                                                    <span>{booking.organisasi}</span>
                                                </div>
                                            )}
                                            <div><span className="font-medium">Keperluan:</span> {booking.details.keperluan}</div>
                                        </div>

                                        {booking.status === "Ditolak" && booking.alasanPenolakan && (
                                            <div className="bg-red-50 p-3 rounded-md border border-red-100 text-red-800">
                                                <span className="font-medium block mb-1">Alasan Penolakan:</span>
                                                {booking.alasanPenolakan}
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
