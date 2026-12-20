import { personalInfo } from './personal';

export const socialLinks = [
  {
    name: 'GitHub',
    url: personalInfo.github,
    icon: 'github',
    ariaLabel: `${personalInfo.name} on GitHub`,
  },
  {
    name: 'LinkedIn',
    url: personalInfo.linkedin,
    icon: 'linkedin',
    ariaLabel: `${personalInfo.name} on LinkedIn`,
  },
  {
    name: 'LeetCode',
    url: personalInfo.leetcode,
    icon: 'leetcode',
    ariaLabel: `${personalInfo.name} on LeetCode`,
  },
  {
    name: 'Email',
    url: `mailto:${personalInfo.email}`,
    icon: 'mail',
    ariaLabel: `Send an email to ${personalInfo.email}`,
  },
];
