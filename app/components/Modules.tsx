'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  UserPlus,
  Stethoscope,
  BedDouble,
  Pill,
  FlaskConical,
  ScanLine,
  Wallet,
  Users,
  Building2,
  ClipboardList,
  Heart,
  Ambulance
} from 'lucide-react';

const modules = [
  {
    id: 'registrasi',
    icon: UserPlus,
    title: 'Modul Registrasi',
    description: 'Pendaftaran pasien rawat jalan dan rawat inap dengan sistem antrian digital.',
    features: [
      'Pendaftaran pasien baru & lama',
      'Sistem antrian digital',
      'Integrasi BPJS & asuransi',
      'Validasi data otomatis',
    ],
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    id: 'rawat-jalan',
    icon: Stethoscope,
    title: 'Rawat Jalan',
    description: 'Manajemen pelayanan rawat jalan dengan penjadwalan dokter terintegrasi.',
    features: [
      'Penjadwalan poli & dokter',
      'Rekam medis elektronik',
      'Resep digital',
      'Rujukan internal',
    ],
    color: 'from-green-500 to-green-600',
    bgColor: 'bg-green-50',
  },
  {
    id: 'rawat-inap',
    icon: BedDouble,
    title: 'Rawat Inap',
    description: 'Monitoring dan manajemen perawatan pasien rawat inap secara real-time.',
    features: [
      'Monitoring tempat tidur',
      'Asuhan keperawatan',
      'Progress notes',
      'Manajemen discharge',
    ],
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    id: 'farmasi',
    icon: Pill,
    title: 'Farmasi',
    description: 'Pengelolaan obat dan distribusi farmasi dengan kontrol stok otomatis.',
    features: [
      'Manajemen stok obat',
      'Resep elektronik',
      'Alert stok minimum',
      'Laporan penggunaan obat',
    ],
    color: 'from-orange-500 to-orange-600',
    bgColor: 'bg-orange-50',
  },
  {
    id: 'laboratorium',
    icon: FlaskConical,
    title: 'Laboratorium',
    description: 'Sistem informasi laboratorium dengan integrasi alat dan hasil digital.',
    features: [
      'Penerimaan sampel',
      'Integrasi alat lab',
      'Hasil digital otomatis',
      'Quality control',
    ],
    color: 'from-red-500 to-red-600',
    bgColor: 'bg-red-50',
  },
  {
    id: 'radiologi',
    icon: ScanLine,
    title: 'Radiologi',
    description: 'PACS terintegrasi untuk manajemen gambar dan laporan radiologi.',
    features: [
      'PACS integration',
      'DICOM viewer',
      'Laporan radiologi',
      'Integrasi EMR',
    ],
    color: 'from-teal-500 to-teal-600',
    bgColor: 'bg-teal-50',
  },
  {
    id: 'keuangan',
    icon: Wallet,
    title: 'Keuangan',
    description: 'Sistem billing dan akuntansi terintegrasi untuk manajemen keuangan RS.',
    features: [
      'Billing otomatis',
      'Klaim BPJS',
      'Laporan keuangan',
      'Multi-payment gateway',
    ],
    color: 'from-indigo-500 to-indigo-600',
    bgColor: 'bg-indigo-50',
  },
  {
    id: 'kepegawaian',
    icon: Users,
    title: 'Kepegawaian',
    description: 'Manajemen SDM rumah sakit dari rekrutmen hingga payroll.',
    features: [
      'Data karyawan',
      'Jadwal shift',
      'Payroll otomatis',
      'Performance review',
    ],
    color: 'from-pink-500 to-pink-600',
    bgColor: 'bg-pink-50',
  },
  {
    id: 'inventory',
    icon: Building2,
    title: 'Inventory & Aset',
    description: 'Pengelolaan inventaris dan aset rumah sakit secara terpusat.',
    features: [
      'Tracking aset',
      'Maintenance schedule',
      'Purchase order',
      'Stock opname',
    ],
    color: 'from-yellow-500 to-yellow-600',
    bgColor: 'bg-yellow-50',
  },
  {
    id: 'igd',
    icon: Ambulance,
    title: 'IGD',
    description: 'Manajemen Instalasi Gawat Darurat dengan triase dan prioritas.',
    features: [
      'Sistem triase',
      'Fast track',
      'Monitoring vital sign',
      'Integrasi rawat inap',
    ],
    color: 'from-red-600 to-red-700',
    bgColor: 'bg-red-100',
  },
  {
    id: 'bedah',
    icon: Heart,
    title: 'Kamar Bedah',
    description: 'Manajemen kamar operasi dan jadwal pembedahan terintegrasi.',
    features: [
      'Jadwal operasi',
      'Pre-op checklist',
      'Post-op monitoring',
      'Inventory alat bedah',
    ],
    color: 'from-rose-500 to-rose-600',
    bgColor: 'bg-rose-50',
  },
  {
    id: 'laporan',
    icon: ClipboardList,
    title: 'Laporan & Analitik',
    description: 'Dashboard analitik dan laporan komprehensif untuk pengambilan keputusan.',
    features: [
      'Dashboard real-time',
      'Custom reports',
      'Export multi-format',
      'Predictive analytics',
    ],
    color: 'from-cyan-500 to-cyan-600',
    bgColor: 'bg-cyan-50',
  },
];

export default function Modules() {
  const [activeModule, setActiveModule] = useState(0);

  return (
    <section id="modul" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-green-100 text-green-600 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Modul Lengkap
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            12+ Modul
            <span className="block text-green-600">Terintegrasi Penuh</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Setiap modul dirancang khusus untuk memenuhi kebutuhan spesifik departemen
            di rumah sakit dengan integrasi data yang seamless.
          </p>
        </motion.div>

        {/* Module Tabs */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Module List */}
          <div className="lg:col-span-4 space-y-2 max-h-[600px] overflow-y-auto pr-2">
            {modules.map((module, index) => (
              <motion.button
                key={module.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                onClick={() => setActiveModule(index)}
                className={`w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all ${activeModule === index
                    ? `${module.bgColor} shadow-md`
                    : 'hover:bg-gray-50'
                  }`}
              >
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${module.color} flex items-center justify-center flex-shrink-0`}>
                  <module.icon className="w-5 h-5 text-white" />
                </div>
                <div className="min-w-0">
                  <h4 className={`font-semibold text-sm ${activeModule === index ? 'text-gray-900' : 'text-gray-600'}`}>
                    {module.title}
                  </h4>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Module Detail */}
          <div className="lg:col-span-8">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-gray-50 rounded-2xl p-8 h-full"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${modules[activeModule].color} flex items-center justify-center`}>
                  {(() => {
                    const IconComponent = modules[activeModule].icon;
                    return <IconComponent className="w-8 h-8 text-white" />;
                  })()}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{modules[activeModule].title}</h3>
                  <p className="text-gray-600">{modules[activeModule].description}</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {modules[activeModule].features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 bg-white rounded-xl p-4">
                    <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${modules[activeModule].color} flex items-center justify-center flex-shrink-0`}>
                      <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Mock UI Preview */}
              <div className="mt-8 bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-400 rounded-full" />
                    <div className="w-3 h-3 bg-yellow-400 rounded-full" />
                    <div className="w-3 h-3 bg-green-400 rounded-full" />
                  </div>
                  <span className="text-gray-400 text-sm">Preview {modules[activeModule].title}</span>
                </div>
                <div className="space-y-3">
                  <div className="h-4 bg-gray-100 rounded w-3/4" />
                  <div className="h-4 bg-gray-100 rounded w-1/2" />
                  <div className="grid grid-cols-3 gap-3 mt-4">
                    <div className="h-20 bg-blue-50 rounded-lg" />
                    <div className="h-20 bg-green-50 rounded-lg" />
                    <div className="h-20 bg-purple-50 rounded-lg" />
                  </div>
                  <div className="h-32 bg-gray-50 rounded-lg mt-4" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
