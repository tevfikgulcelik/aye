export interface MenuItem {
  id: string;
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  fullContent?: string;
  icon: string; // Lucide icon name
}

export interface ReferenceItem {
  name: string;
  sector?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  avatarLetter: string;
  colorClass: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  description: string;
  authority: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  service: string;
  message: string;
}
