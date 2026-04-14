import Image from 'next/image';
import Link from 'next/link';
import { Globe, Rss, Camera, Link2, Video, Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = {
  produk: [
    { label: 'Fitur', href: '#fitur' },
    { label: 'Modul', href: '#modul' },
    { label: 'Keunggulan', href: '#keunggulan' },
    { label: 'Harga', href: '#harga' },
    { label: 'Integrasi', href: '#integrasi' },
  ],
  perusahaan: [
    { label: 'Tentang Kami', href: '#tentang' },
    { label: 'Karir', href: '#karir' },
    { label: 'Blog', href: '#blog' },
    { label: 'Press Kit', href: '#press' },
    { label: 'Partner', href: '#partner' },
  ],
  dukungan: [
    { label: 'Pusat Bantuan', href: '#help' },
    { label: 'Dokumentasi', href: '#docs' },
    { label: 'API Reference', href: '#api' },
    { label: 'Status Sistem', href: '#status' },
    { label: 'Kontak', href: '#kontak' },
  ],
  legal: [
    { label: 'Kebijakan Privasi', href: '#privacy' },
    { label: 'Syarat & Ketentuan', href: '#terms' },
    { label: 'Keamanan Data', href: '#security' },
    { label: 'SLA', href: '#sla' },
  ],
};

const socialLinks = [
  { icon: Globe, href: '#', label: 'Facebook' },
  { icon: Rss, href: '#', label: 'Twitter' },
  { icon: Camera, href: '#', label: 'Instagram' },
  { icon: Link2, href: '#', label: 'LinkedIn' },
  { icon: Video, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* CTA Section */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-gradient-to-r from-blue-600 to-green-500 rounded-3xl p-8 lg:p-12 text-center relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
            </div>

            <div className="relative z-10">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Siap Memulai Transformasi Digital?
              </h2>
              <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
                Bergabung dengan 500+ rumah sakit yang telah mempercayakan operasional mereka kepada SIMRSZEN
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://wa.me/6285121045798"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:scale-105 transition-all inline-flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Hubungi via WhatsApp
                </a>
                <Link
                  href="#kontak"
                  className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/20 transition-all border border-white/20"
                >
                  Kirim Pesan
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="#beranda" className="inline-block mb-6">
              <Image src="/logo.png" alt="SIMRSZEN Logo" width={150} height={50} className="h-12 w-auto brightness-0 invert" />
            </Link>
            <p className="text-gray-400 mb-4 text-sm font-medium">PT Zen Multimedia Indonesia</p>
            <p className="text-gray-400 mb-6 max-w-xs text-sm">
              Sistem Informasi Manajemen Rumah Sakit terintegrasi untuk transformasi digital layanan kesehatan Indonesia.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-bold text-white mb-4">Produk</h3>
            <ul className="space-y-3">
              {footerLinks.produk.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4">Perusahaan</h3>
            <ul className="space-y-3">
              {footerLinks.perusahaan.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4">Dukungan</h3>
            <ul className="space-y-3">
              {footerLinks.dukungan.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="grid sm:grid-cols-3 gap-6 mt-12 pt-8 border-t border-gray-800">
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-blue-500 flex-shrink-0" />
            <span className="text-gray-400 text-sm">info@simrszen.id</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-green-500 flex-shrink-0" />
            <span className="text-gray-400 text-sm">+62 851-2104-5798</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-purple-500 flex-shrink-0" />
            <span className="text-gray-400 text-sm">Purwakarta, Jawa Barat</span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm text-center md:text-left">
              © 2026 PT Zen Multimedia Indonesia. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-gray-500 text-sm">simrszen.id</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
