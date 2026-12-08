import { TbBrandGithub, TbBrandLinkedin } from 'react-icons/tb';

export const profile = {
  name: 'Rafdy Amestira',
  location: 'Jakarta, Indonesia',
  email: 'rafdyamestira@gmail.com',
  photo: '/img/mainprofile.jpg',
  // Cycled by the typing animation in the hero.
  roles: ['a DevOps/SRE Engineer', 'an AWS Certified Solutions Architect', 'a Cloud & Platform Engineer'],
};

// The GitHub account was renamed from "arafdy"; the old profile URL 404s.
export const socialLinks = [
  { label: 'GitHub', url: 'https://github.com/selfishgene42', Icon: TbBrandGithub },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/arafdy', Icon: TbBrandLinkedin },
];
