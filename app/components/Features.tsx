'use client';

import { motion } from 'framer-motion';
import {
  Users,
  Calendar,
  Bed,
  Pill,
  Microscope,
  Scan,
  CreditCard,
  FileText,
  Shield,
  Zap,
  BarChart3,
  Clock
} from 'lucide-react';

const features = [
  {
    icon: Users,
    title: 'Manajemen Pasien',
    description: 'Kelola data pasien secara komprehensif dari pendaftaran hingga follow-up dengan sistem terintegrasi.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Calendar,
    title: 'Penjadwalan Otomatis',
    description: 'Sistem penjadwalan cerdas untuk dokter, ruangan, dan peralatan medis secara otomatis.',
    color: 'from-green-500 to-green-600',
  },
  {
    icon: Bed,
    title: 'Manajemen Rawat Inap',
    description: 'Monitoring real-time ketersediaan tempat tidur dan manajemen perawatan pasien.',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: Pill,
    title: 'Farmasi Terintegrasi',
    description: 'Kelola stok obat, resep digital, dan distribusi farmasi dengan sistem otomatis.',
    color: 'from-orange-500 to-orange-600',
  },
  {
    icon: Microscope,
    title: 'Laboratorium Digital',
    description: 'Integrasi hasil laboratorium langsung ke rekam medis elektronik pasien.',
    color: 'from-red-500 to-red-600',
  },
  {
    icon: Scan,
    title: 'Radiologi & Imaging',
    description: 'PACS terintegrasi untuk manajemen gambar medis dan laporan radiologi.',
    color: 'from-teal-500 to-teal-600',
  },
  {
    icon: CreditCard,
    title: 'Billing & Klaim',
    description: 'Sistem billing otomatis dengan integrasi BPJS dan asuransi kesehatan.',
    color: 'from-indigo-500 to-indigo-600',
  },
  {
    icon: FileText,
    title: 'Rekam Medis Elektronik',
    description: 'Dokumentasi medis digital yang aman dan mudah diakses oleh tenaga medis.',
    color: 'from-pink-500 to-pink-600',
  },
];

const benefits = [
  {
    icon: Shield,
    title: 'Keamanan Data',
    description: 'Enkripsi end-to-end dan compliance dengan standar keamanan data kesehatan.',
  },
  {
    icon: Zap,
    title: 'Performa Tinggi',
    description: 'Response time cepat dengan infrastruktur cloud yang handal.',
  },
  {
    icon: BarChart3,
    title: 'Analitik Real-time',
    description: 'Dashboard analitik untuk monitoring KPI dan pengambilan keputusan.',
  },
  {
    icon: Clock,
    title: 'Support 24/7',
    description: 'Tim support siap membantu kapan saja Anda membutuhkan.',
  },
];

export default function Features() {
  return (
    <section id="fitur" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-blue-100 text-blue-600 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Fitur Unggulan
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Solusi Lengkap untuk
            <span className="block text-blue-600">Rumah Sakit Modern</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            SIMRSZEN menyediakan semua modul yang Anda butuhkan untuk mengelola rumah sakit
            secara efisien dan terintegrasi.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-blue-600 to-green-500 rounded-3xl p-8 lg:p-12"
        >
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Mengapa Memilih SIMRSZEN?
            </h3>
            <p className="text-white/80 max-w-xl mx-auto">
              Keunggulan yang membuat kami menjadi pilihan utama rumah sakit di Indonesia
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-colors"
              >
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="text-white font-semibold mb-2">{benefit.title}</h4>
                <p className="text-white/70 text-sm">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
