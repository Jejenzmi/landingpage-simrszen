'use client';

import { motion } from 'framer-motion';
import {
  CheckCircle2,
  TrendingUp,
  Clock,
  Shield,
  Globe
} from 'lucide-react';

const advantages = [
  {
    icon: TrendingUp,
    title: 'Efisiensi Operasional 40%',
    description: 'Tingkatkan efisiensi operasional rumah sakit hingga 40% dengan otomatisasi proses.',
    stat: '40%',
    statLabel: 'Peningkatan Efisiensi',
  },
  {
    icon: Clock,
    title: 'Waktu Tunggu Berkurang 60%',
    description: 'Kurangi waktu tunggu pasien dengan sistem antrian dan penjadwalan cerdas.',
    stat: '60%',
    statLabel: 'Pengurangan Wait Time',
  },
  {
    icon: Shield,
    title: 'Keamanan Data Terjamin',
    description: 'Data pasien terlindungi dengan enkripsi end-to-end dan backup otomatis.',
    stat: '99.9%',
    statLabel: 'Data Security',
  },
  {
    icon: Globe,
    title: 'Akses Dari Mana Saja',
    description: 'Akses sistem dari perangkat apapun, kapan saja dengan cloud-based architecture.',
    stat: '24/7',
    statLabel: 'Availability',
  },
];

export default function Advantages() {
  return (
    <section id="keunggulan" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-purple-100 text-purple-600 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Keunggulan Kami
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Mengapa Rumah Sakit
            <span className="block text-purple-600">Memilih SIMRSZEN?</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hasil nyata yang dirasakan oleh ratusan rumah sakit yang telah menggunakan SIMRSZEN
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {advantages.map((advantage, index) => (
            <motion.div
              key={advantage.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-purple-500 to-purple-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <advantage.icon className="w-7 h-7 text-white" />
              </div>
              <div className="text-3xl font-bold text-purple-600 mb-2">{advantage.stat}</div>
              <div className="text-sm text-gray-500 mb-3">{advantage.statLabel}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{advantage.title}</h3>
              <p className="text-gray-600 text-sm">{advantage.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Comparison Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden"
        >
          <div className="grid lg:grid-cols-2">
            {/* Before */}
            <div className="p-8 lg:p-12 bg-red-50">
              <h3 className="text-xl font-bold text-red-600 mb-6 flex items-center">
                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Tanpa SIMRSZEN
              </h3>
              <ul className="space-y-4">
                {[
                  'Proses manual dan lambat',
                  'Data pasien tersebar',
                  'Antrian panjang',
                  'Kesalahan medis tinggi',
                  'Laporan sulit dibuat',
                  'Biaya operasional tinggi',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* After */}
            <div className="p-8 lg:p-12 bg-green-50">
              <h3 className="text-xl font-bold text-green-600 mb-6 flex items-center">
                <CheckCircle2 className="w-6 h-6 mr-2" />
                Dengan SIMRSZEN
              </h3>
              <ul className="space-y-4">
                {[
                  'Otomatisasi penuh',
                  'Data terintegrasi real-time',
                  'Antrian digital efisien',
                  'Kesalahan minimal',
                  'Laporan instan',
                  'Efisiensi biaya 40%',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
