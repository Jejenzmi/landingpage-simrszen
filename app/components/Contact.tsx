'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

export default function Contact() {
  const whatsappUrl = 'https://wa.me/6285121045798';

  return (
    <section id="kontak" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-teal-100 text-teal-600 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Hubungi Kami
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Siap Transformasi Digital
            <span className="block text-teal-600">Rumah Sakit Anda?</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hubungi kami untuk demo gratis atau konsultasi kebutuhan SIMRS rumah sakit Anda
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {/* WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4">
              <MessageCircle className="w-7 h-7 text-green-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">WhatsApp</h3>
            <p className="text-green-600 font-medium text-sm">+62 851-2104-5798</p>
            <p className="text-gray-500 text-xs mt-1">Chat langsung dengan tim kami</p>
          </a>

          {/* Phone */}
          <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <Phone className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Telepon</h3>
            <p className="text-gray-600 text-sm">+62 851-2104-5798</p>
            <p className="text-gray-500 text-xs mt-1">Senin - Jumat, 08:00 - 17:00 WIB</p>
          </div>

          {/* Email */}
          <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
              <Mail className="w-7 h-7 text-purple-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Email</h3>
            <p className="text-gray-600 text-sm">info@simrszen.id</p>
            <p className="text-gray-600 text-sm">info@zenmultimedia.co.id</p>
            <p className="text-gray-500 text-xs mt-1">Respon dalam 24 jam</p>
          </div>

          {/* Address */}
          <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
              <MapPin className="w-7 h-7 text-orange-600" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Kantor Pusat</h3>
            <p className="text-gray-600 text-xs">PT Zen Multimedia Indonesia</p>
            <p className="text-gray-600 text-xs">Jl. Taman Pahlawan No.166</p>
            <p className="text-gray-600 text-xs">Purwamekar, Purwakarta</p>
            <p className="text-gray-600 text-xs">Jawa Barat 41119</p>
          </div>
        </motion.div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 bg-gradient-to-r from-blue-600 to-green-500 rounded-3xl p-8 lg:p-12 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
          </div>

          <div className="relative z-10">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Konsultasi Gratis Sekarang
            </h3>
            <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
              Tim kami siap membantu Anda menemukan solusi SIMRS terbaik untuk rumah sakit Anda
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:scale-105 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              Chat via WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
