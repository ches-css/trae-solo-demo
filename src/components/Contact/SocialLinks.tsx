import { motion } from 'framer-motion';
import { Github, Mail, Linkedin, Twitter } from 'lucide-react';

const socialLinks = [
  { icon: Github, href: 'https://github.com/username', label: 'GitHub' },
  { icon: Mail, href: 'mailto:hello@example.com', label: 'Email' },
  { icon: Linkedin, href: 'https://linkedin.com/in/username', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com/username', label: 'Twitter' }
];

export default function SocialLinks() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="space-y-6"
    >
      <h3 className="font-display text-xl font-semibold mb-4">其他方式</h3>
      <p className="text-[var(--color-text-secondary)]">
        也可以通过以下方式联系我
      </p>

      <div className="flex gap-4">
        {socialLinks.map((social) => (
          <motion.a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3 }}
            className="p-4 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] hover:border-[var(--color-accent-primary)] transition-colors"
            aria-label={social.label}
          >
            <social.icon size={24} />
          </motion.a>
        ))}
      </div>
    </motion.div>
  );
}
