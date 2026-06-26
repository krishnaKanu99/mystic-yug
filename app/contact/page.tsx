import type { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: { absolute: 'Contact — MysticYug | Book a Free Audit' },
  description: 'Book a free 30-minute marketing audit with Krishna Kanu, Mumbai.',
  alternates: { canonical: '/contact/' },
};

export default function ContactPage() {
  return <ContactClient />;
}
