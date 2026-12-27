import type { SceneId } from '../ocean/scenes';

export interface Job {
  kind: 'job';
  company: string;
  role: string;
  href: string;
  points: { label: string; text: string }[];
}
interface About {
  kind: 'about';
  paragraphs: string[];
}
interface Skills {
  kind: 'skills';
  intro: string;
  groups: { label: string; tools: string; text: string }[];
}
interface Quote {
  kind: 'quote';
  paragraphs: string[];
  author: string;
  authorRole: string;
  href: string;
}
interface Contact {
  kind: 'contact';
  intro: string;
  links: { label: string; text: string; href: string }[];
}

export interface CvSection {
  id: string;
  /** Label in the navigation; sections without one are reached by scrolling. */
  nav?: string;
  scene: SceneId;
  title: string;
  content: About | Job | Skills | Quote | Contact;
}

export const intro = {
  name: 'Alex Valle',
  initials: 'AV',
  availability: 'Available for Q1 Projects',
  experience: '8+ yrs crafting web worlds',
  role: 'Senior Frontend Engineer',
  stack: 'React, Vue and full-stack systems',
  scene: 'beginning' as SceneId,
};

export const sections: CvSection[] = [
  {
    id: 'about',
    nav: 'About',
    scene: 'lighthouse',
    title: 'About',
    content: {
      kind: 'about',
      paragraphs: [
        'Senior Engineer with 6+ years of experience architecting high-performance applications across the React and Vue/Nuxt ecosystems. I specialize in building type-safe, scalable frontends using TypeScript, TanStack, and Zod, while bridging the gap to the backend with Nest.js and GraphQL.',
        'Beyond standard UI, I bring niche expertise in geospatial visualization with CesiumJS and modern infrastructure via Netlify and Vercel.',
        'I focus on delivering production-ready code: prioritizing performance optimization, accessible design systems with Tailwind CSS, and mentoring teams to maintain high-velocity, component-driven workflows.',
      ],
    },
  },
  {
    id: 'experience',
    nav: 'Experience',
    scene: 'town',
    title: 'SuperSonic POS',
    content: {
      kind: 'job',
      company: 'SuperSonic POS',
      role: 'Senior Software Engineer',
      href: 'https://www.linkedin.com/company/supersonic-pos',
      points: [
        { label: 'Architecture & Microservices', text: 'Architect and deliver end-to-end features within a high-stakes microservice ecosystem, leveraging React SPAs and GraphQL servers for real-time POS operations.' },
        { label: 'Fintech & Compliance', text: 'Spearheaded the total revamp of authentication protocols to meet strict PCI compliance standards, ensuring secure multi-device transactions.' },
        { label: 'Mobile Ecosystem', text: 'Develop and maintain cross-platform mobile applications using React Native (Expo), unifying the user experience across handheld and desktop POS terminals.' },
        { label: 'Feature Engineering', text: 'Integrated complex 3rd-party delivery services and built internal analytics engines to capture and visualize vendor advertising data.' },
      ],
    },
  },
  {
    id: 'theinclab',
    scene: 'breakers',
    title: 'TheIncLab',
    content: {
      kind: 'job',
      company: 'TheIncLab',
      role: 'Software Engineer',
      href: 'https://www.linkedin.com/company/the-inc-lab',
      points: [
        { label: 'Mission-Critical Engineering', text: 'Delivered high-fidelity software solutions for the Department of Defense (DoD), utilizing JavaScript/TypeScript and React in a rigorous, process-driven environment.' },
        { label: 'Quality & Process', text: 'Championed Agile ceremonies and strict engineering standards, ensuring the delivery of “life-critical” software with zero-fail tolerance.' },
        { label: 'Mentorship', text: 'Acted as a technical lead for junior developers, raising the bar for code quality through rigorous peer reviews and architectural guidance.' },
      ],
    },
  },
  {
    id: 'the-well',
    scene: 'pink',
    title: 'The WELL',
    content: {
      kind: 'job',
      company: 'The WELL',
      role: 'Frontend Engineer',
      href: 'https://www.linkedin.com/company/well1',
      points: [
        { label: 'System Architecture', text: 'Engineered a high-traffic booking system using Nuxt.js and PostgreSQL, integrating the Mindbody API to handle complex scheduling and real-time availability.' },
        { label: 'Performance & Caching', text: 'Implemented Redis caching layers to provide instant search results and optimized Node.js cron jobs for automated multi-channel notifications (Instructor/Student).' },
        { label: 'Content & Distribution', text: 'Developed a headless CMS architecture using Sanity.io for the editorial blog and built a white-labeled web component library on top of Nuxt to allow seamless platform integration.' },
        { label: 'Leadership', text: 'Directed the frontend roadmap, prioritizing user-centric design and high-performance editorial experiences.' },
      ],
    },
  },
  {
    id: 'skills',
    nav: 'Skills',
    scene: 'seabed',
    title: 'Tech stack',
    content: {
      kind: 'skills',
      intro: 'Modern tools for complex problems. I specialize in the React and Vue ecosystems, with extended proficiency in mobile development, cloud systems, and decentralized web technologies.',
      groups: [
        { label: 'The Core Fundamentals', tools: 'JavaScript, TypeScript, HTML, CSS', text: 'Deep-rooted mastery of the vanilla web. I believe frameworks are only as strong as the underlying code; I prioritize clean, semantic HTML and modern CSS, leveraging TypeScript to ensure every line of JavaScript is type-safe, performant, and maintainable from the ground up.' },
        { label: 'Framework Agnosticism', tools: 'React, Vue/Nuxt, Svelte', text: 'Whether architecting complex state management in a React SPA or building high-speed interfaces with SvelteKit, I select the optimal tool for the project to deliver high-end UI/UX without getting lost in framework jargon.' },
        { label: 'Runtime & Mobile Deployment', tools: 'Node.js, Deno, React Native, iOS, Android', text: 'I build robust backends using Node.js and Deno runtimes, while bridging the gap to mobile by deploying high-performance React Native applications directly to the iOS App Store and Google Play.' },
      ],
    },
  },
  {
    id: 'testimonial',
    nav: 'Kind words',
    scene: 'night',
    title: 'Kind words',
    content: {
      kind: 'quote',
      paragraphs: [
        'I’ve had the privilege of working closely with Alex Valle, and I can confidently say he’s an exceptional software engineer with a rare combination of technical expertise, business acumen, and a people-focused approach to problem-solving.',
        'Alex is not just a coder; he’s a strategic thinker who brings a business-first mindset to every project. His passion for leveraging technology to create meaningful value is truly inspiring. Alex understands how to align technical solutions with broader business goals, ensuring that every stakeholder benefits.',
      ],
      author: 'Jeremy Ramos',
      authorRole: 'Engineering & Product Executive',
      href: 'https://www.linkedin.com/in/alexv/#recommendations',
    },
  },
  {
    id: 'contact',
    nav: 'Contact',
    scene: 'home',
    title: 'Contact',
    content: {
      kind: 'contact',
      intro: 'Reach out to connect, collaborate, and create together.',
      links: [
        { label: 'Email', text: 'alex.valle@gmail.com', href: 'mailto:alex.valle@gmail.com' },
        { label: 'LinkedIn', text: 'linkedin.com/in/alexv', href: 'https://www.linkedin.com/in/alexv' },
        { label: 'GitHub', text: 'github.com/krystlc', href: 'https://github.com/krystlc' },
      ],
    },
  },
];
