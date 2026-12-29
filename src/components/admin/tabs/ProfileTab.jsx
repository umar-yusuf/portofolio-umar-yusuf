import { Plus, Trash2 } from 'lucide-react';
import {
  ImageUploaderField,
  SectionCard,
  TextAreaField,
  TextField,
} from '../AdminFields';

export default function ProfileTab({ config, setConfig }) {
  const { profile } = config;

  const updateProfile = (patch) => {
    setConfig((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  };

  const updateHighlight = (idx, field, val) => {
    const next = [...(profile.heroHighlights || [])];
    next[idx] = { ...next[idx], [field]: val };
    updateProfile({ heroHighlights: next });
  };

  const addHighlight = () => {
    updateProfile({
      heroHighlights: [...(profile.heroHighlights || []), { label: 'Label Baru', value: 'Nilai' }],
    });
  };

  const removeHighlight = (idx) => {
    updateProfile({
      heroHighlights: (profile.heroHighlights || []).filter((_, i) => i !== idx),
    });
  };

  return (
    <div className="space-y-6">
      <SectionCard
        title="Identitas Utama & Hero"
        description="Informasi yang tampil di bagian paling atas website dan judul tab browser."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Nama Lengkap (dengan gelar)"
            value={profile.name}
            onChange={(val) => updateProfile({ name: val })}
          />
          <TextField
            label="Nama Singkat (Navbar & Monogram)"
            value={profile.shortName}
            onChange={(val) => updateProfile({ shortName: val })}
          />
          <TextField
            label="Monogram Logo"
            value={profile.monogram}
            onChange={(val) => updateProfile({ monogram: val.slice(0, 3) })}
            hint="Maksimal 3 huruf, tampil di pojok kiri atas Navbar."
          />
          <TextField
            label="Domisili Sekarang (Tampil di Hero & Kontak)"
            value={profile.currentLocation ?? ''}
            onChange={(val) => updateProfile({ currentLocation: val })}
            placeholder="Contoh: Sampit, Kalimantan Tengah"
            hint="Jika dikosongkan, otomatis memakai lokasi pengalaman aktif atau kota asal."
          />
          <TextField
            label="Perusahaan Aktif Sekarang (Tampil di Hero)"
            value={profile.currentCompany ?? ''}
            onChange={(val) => updateProfile({ currentCompany: val })}
            placeholder="Kosongkan untuk otomatis dari pengalaman 'Aktif'"
            hint="Otomatis menampilkan perusahaan yang ditandai Aktif pada tab Pengalaman."
          />
          <TextField
            label="Kota Asal (Data CV / Opsional)"
            value={profile.location}
            onChange={(val) => updateProfile({ location: val })}
          />
        </div>

        <div className="mt-4 space-y-4">
          <TextField
            label="Badge Status Atas Hero"
            value={profile.heroBadge}
            onChange={(val) => updateProfile({ heroBadge: val })}
            placeholder="Kosongkan untuk menyembunyikan badge"
          />
          <TextField
            label="Headline Profesional"
            value={profile.headline}
            onChange={(val) => updateProfile({ headline: val })}
          />
          <TextAreaField
            label="Deskripsi Singkat Hero"
            rows={3}
            value={profile.heroDescription}
            onChange={(val) => updateProfile({ heroDescription: val })}
          />
          <TextAreaField
            label="Ringkasan Profil Singkat (Bagian Tentang Saya)"
            rows={4}
            value={profile.summary}
            onChange={(val) => updateProfile({ summary: val })}
          />
        </div>
      </SectionCard>

      <SectionCard
        title="Foto Profil Hero"
        description="Tampil dalam bingkai potret 4:5 di sisi kanan Hero."
      >
        <ImageUploaderField
          label="Foto Profil"
          value={profile.profileImage}
          onChange={(val) => updateProfile({ profileImage: val })}
          maxWidth={800}
          placeholder="/images/profile-umar.jpg"
          aspectClass="aspect-[4/5]"
        />
      </SectionCard>

      <SectionCard
        title="Highlight Angka / Metrik di Hero"
        description="Maksimal 3 metrik disarankan agar tampilan rapi di semua ukuran layar."
        action={
          <button
            type="button"
            onClick={addHighlight}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950"
          >
            <Plus className="h-3.5 w-3.5" />
            Tambah Metrik
          </button>
        }
      >
        <div className="space-y-3">
          {(profile.heroHighlights || []).map((item, idx) => (
            <div
              key={idx}
              className="grid items-end gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/50 sm:grid-cols-12"
            >
              <div className="sm:col-span-5">
                <TextField
                  label="Nilai / Angka"
                  value={item.value}
                  onChange={(val) => updateHighlight(idx, 'value', val)}
                />
              </div>
              <div className="sm:col-span-6">
                <TextField
                  label="Keterangan"
                  value={item.label}
                  onChange={(val) => updateHighlight(idx, 'label', val)}
                />
              </div>
              <div className="sm:col-span-1">
                <button
                  type="button"
                  onClick={() => removeHighlight(idx)}
                  aria-label="Hapus metrik"
                  className="flex h-10 w-full items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="Kontak Langsung & Media Sosial"
        description="Dipakai otomatis untuk semua tombol & ikon di Hero, Navbar, Kontak, dan Footer."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Nomor Telepon (Tampilan)"
            value={profile.phoneDisplay}
            onChange={(val) => updateProfile({ phoneDisplay: val })}
          />
          <TextField
            label="Nomor WhatsApp Internasional"
            value={profile.phoneInternational}
            onChange={(val) => updateProfile({ phoneInternational: val })}
            hint="Format kode negara tanpa +, contoh: 6285137164464"
          />
          <TextField
            label="Alamat Email"
            type="email"
            value={profile.email}
            onChange={(val) => updateProfile({ email: val })}
          />
          <TextField
            label="Subjek Email Otomatis"
            value={profile.emailSubject}
            onChange={(val) => updateProfile({ emailSubject: val })}
          />
          <TextField
            label="URL Instagram"
            value={profile.instagramUrl ?? ''}
            onChange={(val) => updateProfile({ instagramUrl: val })}
            placeholder="https://instagram.com/username_anda"
            hint="Kosongkan jika tidak ingin menampilkan ikon Instagram."
          />
          <TextField
            label="URL LinkedIn"
            value={profile.linkedinUrl ?? ''}
            onChange={(val) => updateProfile({ linkedinUrl: val })}
            placeholder="https://linkedin.com/in/username_anda"
            hint="Kosongkan jika tidak ingin menampilkan ikon LinkedIn."
          />
        </div>
        <div className="mt-4">
          <TextAreaField
            label="Pesan Pembuka WhatsApp Otomatis"
            rows={2}
            value={profile.whatsappMessage}
            onChange={(val) => updateProfile({ whatsappMessage: val })}
          />
        </div>
      </SectionCard>
    </div>
  );
}
