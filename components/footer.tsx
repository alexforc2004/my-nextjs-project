"use client"

import Link from "next/link"
import { FaWhatsapp, FaFacebook, FaInstagram } from "react-icons/fa"
import { FiMail, FiPhone, FiLock } from "react-icons/fi"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground border-t border-primary-hover">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">حجاب إيليجانس</h3>
            <p className="text-primary-foreground/80">متجرك للعبايات العصرية</p>
            <p className="text-sm text-primary-foreground/70">
              وجهتك للعبايات المغربية العصرية، مصنوعة بأناقة واحترافية
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">روابط سريعة</h4>
            <nav className="flex flex-col space-y-2">
              <Link href="/" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                الرئيسية
              </Link>
              <Link
                href="/products"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                المنتجات
              </Link>
              <Link
                href="/about"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                من نحن
              </Link>
              <Link
                href="/contact"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                اتصل بنا
              </Link>
            </nav>
          </div>

          {/* Contact & Social */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">تواصل معنا</h4>
            <div className="space-y-3">
              <a
                href="tel:0631721359"
                className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                <FiPhone className="h-5 w-5" />
                <span>0631721359</span>
              </a>
              <a
                href="mailto:ff219541@gmail.com"
                className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
              >
                <FiMail className="h-5 w-5" />
                <span>ff219541@gmail.com</span>
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4 pt-2">
              <a
                href="https://wa.me/212631721359"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors hover:scale-110 transform duration-200"
              >
                <FaWhatsapp className="h-6 w-6" />
                <span className="sr-only">واتساب</span>
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors hover:scale-110 transform duration-200"
              >
                <FaFacebook className="h-6 w-6" />
                <span className="sr-only">فيسبوك</span>
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors hover:scale-110 transform duration-200"
              >
                <FaInstagram className="h-6 w-6" />
                <span className="sr-only">انستغرام</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-primary-foreground/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/70">
            &copy; {new Date().getFullYear()} حجاب إيليجانس. جميع الحقوق محفوظة.
          </p>
          <Link href="/admin/login">
            <Button variant="secondary" size="sm" className="gap-2">
              <FiLock className="h-4 w-4" />
              دخول الإدارة
            </Button>
          </Link>
        </div>
      </div>
    </footer>
  )
}
