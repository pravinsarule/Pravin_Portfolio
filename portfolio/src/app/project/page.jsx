import React from 'react';
import ProjectsClient from '../../components/ProjectsClient';

export const metadata = {
  title: 'Projects',
  description:
    'Selected AI and full-stack projects by Pravin Sarule, including Jurinex.ai, Classmate.ai, Plant Disease Detection, and Eye Blink Detection System.',
  alternates: {
    canonical: '/project',
  },
};

export default function ProjectPage() {
  return <ProjectsClient />;
}

