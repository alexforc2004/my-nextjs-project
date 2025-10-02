"use client"

import { motion } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FiAward, FiHeart, FiTruck } from "react-icons/fi"
import { AnnouncementBanner } from "@/components/announcement-banner"

export default function AboutPage() {
  const features = [
    {
      icon: FiAward,
      title: "جودة عالية",
      description: "نستخدم أفضل المواد لصنع عباياتنا الأنيقة",
    },
    {
      icon: FiHeart,
      title: "مصنوعة بحب",
      description: "كل قطعة مصممة بعناية واهتمام بالتفاصيل",
    },
    {
      icon: FiTruck,
      title: "توصيل سريع",
      description: "شحن سريع وموثوق في جميع أنحاء المغرب",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBanner />
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-primary text-primary-foreground py-20">
          <div className="container mx-auto px-4 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              عن حجاب إيليجانس
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-primary-foreground/90 max-w-3xl mx-auto"
            >
              وجهتك للعبايات المغربية العصرية، مصنوعة بأناقة واحترافية
            </motion.p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">قصتنا</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    تأسست حجاب إيليجانس برؤية لتوفير عبايات أنيقة وعالية الجودة للمرأة المغربية العصرية التي تمزج بين
                    القيم التقليدية والأسلوب المعاصر.
                  </p>
                  <p>
                    نؤمن بأن الحشمة والموضة يمكن أن يتعايشا بشكل جميل. كل قطعة من قطعنا مصممة بعناية لتجعلك تشعرين
                    بالثقة والراحة والأناقة.
                  </p>
                  <p>التزامنا بالجودة ورضا العملاء والتصميم الخالد جعلنا اسمًا موثوقًا في الموضة المغربية.</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative aspect-square rounded-lg overflow-hidden bg-muted"
              >
                <img
                  src="/elegant-moroccan-abaya-collection.jpg"
                  alt="Our Collection"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-center mb-12"
            >
              لماذا تختارينا
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center space-y-4"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground">
                    <feature.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
