import React from 'react';
import CertificationsClient from '../../components/CertificationsClient';

export const metadata = {
  title: 'Certifications',
  description:
    'Verified certifications earned by Pravin Sarule in Software Engineering, Python for AI, Problem Solving, and Responsive Web Design.',
  alternates: {
    canonical: '/certification',
  },
};

export default function CertificationPage() {
  return <CertificationsClient />;
}

