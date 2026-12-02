import { DatabaseZap } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'

/** Ditampilkan bila dataset belum diimpor/tervalidasi. Tidak pernah menampilkan Al-Qur'an yang tidak lengkap. */
export function QuranUnavailable({ reason }: { reason?: string }) {
  return (
    <Card>
      <EmptyState
        icon={DatabaseZap}
        title="Data Al-Qur’an belum tersedia"
        description="Dataset Al-Qur’an belum tersedia di server aplikasi. Teks ayat tidak akan ditampilkan sampai data diimpor dan lolos validasi."
      />
      <div role="status" className="mx-5 mb-4 rounded-xl border border-line bg-canvas px-4 py-3 text-sm">
        <p className="font-semibold">Status pemasangan dataset</p>
        <p className="mt-1 text-muted-strong">Belum tersedia untuk dibaca.</p>
      </div>
      <details className="border-t border-line px-5 py-4 text-sm">
        <summary className="min-h-[44px] cursor-pointer py-2.5 font-semibold text-brand">Petunjuk instalasi untuk pengembang</summary>
        <div className="type-body space-y-2 pb-2">
          {reason && <p>{reason}</p>}
          <ol className="list-decimal space-y-1 pl-5">
            <li>Pastikan migrasi <code>20260102000000_quran_reader.sql</code> dan <code>20260103000000_translation_provenance.sql</code> sudah diterapkan.</li>
            <li>Periksa sumber, unduhan, dan lisensi di <code>data/quran-source/README.md</code>; jangan impor terjemahan sebelum izin penggunaannya jelas.</li>
            <li>Jalankan <code>npm run quran:record</code>, <code>npm run quran:validate</code>, lalu impor hanya setelah semua prasyarat terpenuhi.</li>
          </ol>
          <p>Panduan lengkap: <code>docs/QURAN_DATA.md</code>.</p>
        </div>
      </details>
    </Card>
  )
}
