'use client';

import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Code, Cpu, Shield, TrendingUp, Monitor } from "lucide-react";
import LeadForm from "@/components/LeadForm";

const courses = [
  {
    title: "MS-CIT",
    description: "International standard comprehensive computer course. Master the basics and beyond.",
    image: "https://placehold.co/600x400/2563eb/ffffff?text=MS-CIT",
    highlight: true
  },
  {
    title: "AI & Machine Learning",
    description: "Dive into the future with Artificial Intelligence and ML algorithms.",
    image: "https://placehold.co/600x400/ea580c/ffffff?text=AI+%26+ML",
  },
  {
    title: "Web Designing",
    description: "Create stunning websites with modern tools and design principles.",
    image: "https://placehold.co/600x400/16a34a/ffffff?text=Web+Design",
  },
  {
    title: "Cyber Security",
    description: "Protect digital assets and learn ethical hacking fundamentals.",
    image: "https://placehold.co/600x400/dc2626/ffffff?text=Cyber+Security",
  },
  {
    title: "Digital Marketing",
    description: "Master social media, SEO, and online branding strategies.",
    image: "https://placehold.co/600x400/9333ea/ffffff?text=Digital+Marketing",
  },
  {
    title: "Typing Proficiency",
    description: "Certificate of Computer Typing Proficiency for professional speed.",
    image: "https://placehold.co/600x400/ca8a04/ffffff?text=Typing",
  },
  {
    title: "Tally & Accounting",
    description: "Expertise in Tally and financial accounting software.",
    image: "https://placehold.co/600x400/0891b2/ffffff?text=Tally",
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

export default function Home() {
  return (
    <div className={styles.page}>



      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={`${styles.heroContent} container`}>
          <div className={styles.heroText}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '1.5rem' }}>
                <div style={{ position: 'relative', width: '180px', height: '70px' }}>
                  <Image
                    src="https://placehold.co/400x160/ffffff/ea580c?text=MKCL+KLiC+Logo"
                    alt="MKCL KLiC Logo"
                    fill
                    style={{ objectFit: 'contain', objectPosition: 'left' }}
                    priority
                    unoptimized
                  />
                </div>
              </div>

              <span className={styles.badge} style={{ background: '#ea580c', color: 'white', border: 'none', fontSize: '1rem', padding: '0.75rem 1.5rem' }}>
                MKCL's Authorized Satellite Learning Center
              </span>

              <h1 className={styles.title} style={{ marginTop: '1.5rem' }}>
                Empowering Your <br />
                <span style={{ color: 'var(--primary)' }}>Digital Future</span>
              </h1>
              <p className={styles.subtitle}>
                Join MMV Computer Academy to master the skills of tomorrow. From MS-CIT to AI & Machine Learning, we guide your path to success.
              </p>
              <div className={styles.heroButtons}>
                <Link href="#courses" className="btn btn-primary">
                  Explore Courses
                </Link>
                <Link href="#contact" className="btn btn-secondary">
                  Enquire Now
                </Link>
              </div>
            </motion.div>
          </div>

          <div className={styles.heroFormContainer}>
            <LeadForm />
          </div>
        </div>
      </section>



      {/* Courses Section */}
      <section id="courses" className={styles.coursesSection}>
        <div className="container">
          <h2 className="section-title">Our Courses</h2>
          <div className={styles.grid}>
            {courses.map((course, index) => (
              <motion.div
                key={index}
                className={styles.card}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className={styles.cardImageContainer}>
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    style={{ objectFit: 'cover' }}
                    unoptimized
                  />
                </div>
                <div className={styles.cardContent}>
                  <h3 className={styles.cardTitle}>{course.title}</h3>
                  <p className={styles.cardDesc}>{course.description}</p>
                  <Link href="#contact" className={styles.cardLink}>
                    Learn More <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className={styles.featuresSection}>
        <div className="container">
          <div className={styles.featureGrid}>
            <div className={styles.featureContent}>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
                Why Choose MMV Academy?
              </h2>
              <p style={{ color: 'var(--muted-foreground)', marginBottom: '2rem' }}>
                We are an MKCL Authorized Satellite Learning Center committed to providing high-quality computer education.
              </p>

              <div className={styles.featureList}>
                {[
                  { title: "MKCL Authorized", desc: "Recognized certification and standard curriculum." },
                  { title: "Expert Faculty", desc: "Learn from experienced professionals." },
                  { title: "Modern Labs", desc: "State-of-the-art computer infrastructure." },
                  { title: "Job Oriented", desc: "Courses designed to get you hired." }
                ].map((feature, i) => (
                  <div key={i} className={styles.featureItem}>
                    <div className={styles.featureIcon}><Shield size={20} /></div>
                    <div>
                      <h4 style={{ fontWeight: 700 }}>{feature.title}</h4>
                      <p style={{ fontSize: '0.9rem', color: 'var(--muted-foreground)' }}>{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ flex: 1, background: '#fff', borderRadius: '1rem', padding: '2rem', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
              {/* Illustration Placeholder */}
              <div style={{ width: '100%', height: '300px', background: 'linear-gradient(to bottom right, #e0f2fe, #f0f9ff)', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Monitor size={64} style={{ opacity: 0.2 }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={styles.contactSection}>
        <div className="container">
          <h2 className="section-title">Visit Us Today</h2>
          <div className={styles.contactContainer}>
            <div className={styles.contactCard}>
              <div className={styles.contactItem}>
                <div className={styles.featureIcon}><Shield size={24} /></div> {/* Using Shield as generic icon, can swap */}
                <div>
                  <span className={styles.contactLabel}>Address</span>
                  <p>C/o Mahila Mahavidyalaya Campus,<br />152, Nandanvan, Nagpur-24</p>
                </div>
              </div>

              <div className={styles.contactItem}>
                <div className={styles.featureIcon}><Shield size={24} /></div>
                <div>
                  <span className={styles.contactLabel}>Phone</span>
                  <p>9511796583, 7666009145</p>
                  <p>9372717636, 9923118407</p>
                </div>
              </div>

              <div style={{ marginTop: '2rem' }}>
                <iframe
                  width="100%"
                  height="250"
                  style={{ border: 0, borderRadius: '0.5rem' }}
                  loading="lazy"
                  allowFullScreen
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.234567890123!2d79.123456!3d21.123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDA3JzM0LjQiTiA3OcKwMDcnMzQuNCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
                  onError={(e) => console.error("Map load failed", e)}
                ></iframe>
              </div>
            </div>

            <form style={{ padding: '2rem' }}>
              <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Send an Enquiry</h3>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <input type="text" placeholder="Your Name" style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)' }} />
                <input type="tel" placeholder="Phone Number" style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)' }} />
                <textarea placeholder="Message / Course Interest" rows={4} style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)' }}></textarea>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
              </div>
            </form>
          </div>
        </div>
      </section>



    </div>
  );
}
