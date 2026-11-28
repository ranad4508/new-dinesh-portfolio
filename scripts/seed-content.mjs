/**
 * NOTE: document IDs must not contain a dot — Sanity treats dotted IDs as private (not readable by the public
 * query the website uses). Use dashes.
 *
 * The initial content for the Sanity dataset. Edit freely, then run `npm run seed` in /studio —
 * but note that seeding REPLACES documents with the same _id, so after you start editing in the
 * Studio you normally never need to seed again.
 *
 * Verified facts only: dates and titles come from the certificates themselves, and every
 * link was checked (dead links were removed).
 */
import { readFileSync } from 'node:fs'

const manifest = JSON.parse(readFileSync(new URL('./cloudinary-manifest.json', import.meta.url), 'utf8'))
const CLOUD = 'deg6xqrec'

/** A Cloudinary asset in the shape `sanity-plugin-cloudinary` stores. */
function asset(key) {
  const m = manifest[key]
  if (!m) throw new Error(`Missing Cloudinary manifest entry: ${key}`)
  const url = `https://res.cloudinary.com/${CLOUD}/image/upload/${m.publicId}.${m.format}`
  return {
    _type: 'cloudinary.asset',
    public_id: m.publicId,
    resource_type: 'image',
    type: 'upload',
    format: m.format,
    width: m.width,
    height: m.height,
    bytes: m.bytes,
    url,
    secure_url: url,
    _version: 1,
  }
}

const image = (key, alt) => ({ _type: 'cloudImage', alt, asset: asset(key) })

/** Sanity needs a stable `_key` on every object inside an array. */
const keyed = (prefix, items) => items.map((item, i) => ({ _key: `${prefix}${i + 1}`, ...item }))

const skill = (name, icon) => ({ name, icon })

// ---------------------------------------------------------------------------
// Singletons
// ---------------------------------------------------------------------------
const profile = {
  _id: 'profile',
  _type: 'profile',
  name: 'Dinesh Kumar Rana',
  initials: 'DR',
  tagline: 'Full stack developer building AI-powered products and deploying them on AWS.',
  headline:
    "Hey there! I'm a Full Stack Developer building AI-powered products and deploying them on AWS.",
  heroLeftWord: 'FULL STACK',
  heroRightWord: 'DEVELOPER',
  heroImage: image(
    'profile/hero-cutout',
    'Dinesh Kumar Rana, a full stack developer, standing with his arms crossed',
  ),
  availability: { open: true, label: 'Available for new opportunities' },
  marqueeTech: [
    'aws', 'openai', 'react', 'typescript', 'nextjs', 'nodejs', 'express',
    'python', 'mongodb', 'postgresql', 'mysql', 'tailwind', 'flutter', 'git',
  ],
  email: 'ranad4508@gmail.com',
  phone: '+977 9865747518',
  location: 'Kathmandu, Nepal',
  resumeUrl: 'https://drive.google.com/file/d/1MWAZKco0A-VIzIpiZINw165E820zHc-K/view?usp=sharing',
  socials: keyed('social', [
    { label: 'GitHub', icon: 'github', url: 'https://github.com/ranad4508' },
    { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/dinesh-rana-616a18225/' },
    { label: 'Email', icon: 'mail', url: 'mailto:ranad4508@gmail.com' },
  ]),
  stats: keyed('stat', [
    { label: 'Projects built', value: 22, suffix: '+', decimals: 0 },
    { label: 'Years of experience', value: 1.5, suffix: '+', decimals: 1 },
    { label: 'Certificates earned', value: 7, decimals: 0 },
  ]),
  seo: {
    title: 'Dinesh Kumar Rana — Full Stack, AI & AWS Engineer',
    description:
      'Portfolio of Dinesh Kumar Rana — a full stack developer building AI-powered products and deploying them on AWS. Based in Kathmandu, Nepal.',
  },
}

const about = {
  _id: 'about',
  _type: 'about',
  image: image('profile/about', 'Dinesh Kumar Rana standing on a mountain trail above the clouds'),
  lead: "I turn ideas into fast, thoughtful software — and I'm steadily growing from full stack developer into an AI and cloud engineer.",
  paragraphs: [
    "I'm a Bachelor of Computer Application graduate from Kathmandu. My journey started with web development, grew into mobile apps with Flutter and Android, and settled into full stack work on the MERN stack.",
    "Today I'm focused on the next layer: wiring AI into products people actually use, and learning to run them reliably on AWS. I care about solutions that are functional, easy to use, and a pleasure to look at.",
  ],
  pillars: keyed('pillar', [
    {
      icon: 'layers',
      title: 'Full Stack Development',
      description:
        'From polished React interfaces to Node APIs and databases — I take features from idea to production, end to end.',
      tags: ['React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'PostgreSQL'],
    },
    {
      icon: 'brain',
      title: 'AI Engineering',
      description:
        'I integrate language-model APIs into real products — from a GPT-3 playground to an AI-assisted resume builder.',
      tags: ['OpenAI API', 'Python', 'Pandas', 'NumPy'],
    },
    {
      icon: 'cloud',
      title: 'AWS Cloud',
      description:
        'Building cloud foundations: I completed the AWS Cloud Practitioner course and I am applying it to deploy and scale what I build.',
      tags: ['AWS fundamentals', 'Vercel', 'Netlify', 'Cloudflare'],
    },
  ]),
  facts: keyed('fact', [
    { icon: 'map-pin', label: 'Based in', value: 'Kathmandu, Nepal' },
    { icon: 'graduation', label: 'Education', value: 'BCA, 2021 – 2025', detail: 'Orchid International College' },
    { icon: 'compass', label: 'Currently exploring', value: 'AI engineering & AWS', detail: 'Cloud Practitioner course, Jan 2026' },
  ]),
}

// ---------------------------------------------------------------------------
// Skills
// ---------------------------------------------------------------------------
const skillCategories = [
  {
    id: 'frontend', order: 10, title: 'Frontend', tone: 'primary', span: 2, focus: false,
    blurb: 'Fast, accessible, animated interfaces that feel good to use.',
    skills: [
      skill('React', 'react'), skill('Next.js', 'nextjs'), skill('TypeScript', 'typescript'),
      skill('Tailwind CSS', 'tailwind'), skill('Framer Motion', 'framer'), skill('Redux', 'redux'),
      skill('SWR', 'swr'), skill('HTML5', 'html5'), skill('CSS3', 'css3'),
      skill('Bootstrap', 'bootstrap'), skill('jQuery', 'jquery'),
    ],
  },
  {
    id: 'ai', order: 20, title: 'AI & Data', tone: 'tertiary', span: 1, focus: true,
    blurb: 'Putting language models and data tooling to work inside products.',
    skills: [skill('OpenAI API', 'openai'), skill('Python', 'python'), skill('Pandas', 'pandas'), skill('NumPy', 'numpy')],
  },
  {
    id: 'backend', order: 30, title: 'Backend & Databases', tone: 'primary', span: 1, focus: false,
    blurb: 'APIs and data layers that stay simple and dependable.',
    skills: [
      skill('Node.js', 'nodejs'), skill('Express', 'express'), skill('MongoDB', 'mongodb'),
      skill('PostgreSQL', 'postgresql'), skill('MySQL', 'mysql'), skill('Firebase', 'firebase'),
      skill('PHP', 'php'), skill('.NET', 'dotnet'),
    ],
  },
  {
    id: 'cloud', order: 40, title: 'Cloud & Deployment', tone: 'accent', span: 1, focus: true,
    blurb: 'Shipping to the web, and building up AWS foundations.',
    skills: [skill('AWS (fundamentals)', 'aws'), skill('Vercel', 'vercel'), skill('Netlify', 'netlify'), skill('Cloudflare', 'cloudflare')],
  },
  {
    id: 'mobile', order: 50, title: 'Mobile', tone: 'tertiary', span: 1, focus: false,
    blurb: 'Cross-platform and native apps, from Flutter to Android.',
    skills: [
      skill('Flutter', 'flutter'), skill('Dart', 'dart'), skill('React Native', 'react'),
      skill('Android', 'android'), skill('Kotlin', 'kotlin'), skill('Android Studio', 'androidstudio'),
    ],
  },
  {
    id: 'languages-tools', order: 60, title: 'Languages & Tools', tone: 'accent', span: 3, focus: false,
    blurb: 'The everyday toolkit behind all of it.',
    skills: [
      skill('JavaScript', 'javascript'), skill('TypeScript', 'typescript'), skill('Python', 'python'),
      skill('Java', 'java'), skill('PHP', 'php'), skill('C++', 'cpp'), skill('C', 'c'),
      skill('Git', 'git'), skill('GitHub', 'github'), skill('VS Code', 'vscode'),
      skill('Figma', 'figma'), skill('Jira', 'jira'),
    ],
  },
].map(({ id, skills, ...rest }) => ({
  _id: `skillCategory-${id}`,
  _type: 'skillCategory',
  ...rest,
  skills: keyed('skill', skills),
}))

// ---------------------------------------------------------------------------
// Experience & education
// ---------------------------------------------------------------------------
const experience = [
  {
    _id: 'experience-was-media',
    _type: 'experience',
    role: 'Frontend Developer',
    company: 'W.A.S. Media Marketing',
    logo: image('logos/was-media', 'W.A.S. Media Marketing logo'),
    logoFit: 'contain',
    startDate: '2023-11-01',
    endDate: '2025-06-30',
    bullets: [
      'Built and maintained responsive user interfaces with modern frontend technologies.',
      'Integrated APIs using Redux, SWR and Axios.',
      'Kept performance high and the experience seamless across devices.',
      'Worked with backend teams to make data fetching more efficient.',
    ],
    tech: ['React', 'Redux', 'SWR', 'Axios'],
  },
  {
    _id: 'experience-ksw-techzone',
    _type: 'experience',
    role: 'Frontend Intern',
    company: 'KSW TechZone',
    logo: image('logos/ksw-techzone', 'KSW TechZone logo'),
    logoFit: 'contain',
    startDate: '2023-08-24',
    endDate: '2023-11-29',
    bullets: [
      'Developed responsive web applications with modern frontend technologies.',
      'Worked with the design team to turn UI/UX designs into working interfaces.',
      'Took part in code reviews and team meetings.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript'],
  },
]

const education = [
  {
    _id: 'education-orchid',
    _type: 'education',
    degree: 'Bachelor of Computer Application',
    institution: 'Orchid International College',
    location: 'Gaushala, Kathmandu',
    logo: image('logos/orchid-college', 'Orchid International College logo'),
    logoFit: 'contain',
    startYear: 2021,
    endYear: 2025,
    highlights: ['Member of the Computer Science Club', 'Represented the college at Can Info Tech'],
  },
  {
    _id: 'education-nasa',
    _type: 'education',
    degree: 'Higher Secondary Education',
    institution: "Nasa Int'l College",
    location: 'Tinkune, Kathmandu',
    logo: image('logos/nasa-college', "Nasa Int'l College logo"),
    logoFit: 'contain',
    startYear: 2018,
    endYear: 2020,
    highlights: ['Science stream with Computer Science', 'Took part in a quiz competition'],
  },
  {
    _id: 'education-soo-jung',
    _type: 'education',
    degree: 'Secondary Education',
    institution: 'Soo-Jung English Boarding School',
    location: 'Rajpur, Doti',
    logo: image('logos/soo-jung-school', 'Soo-Jung English Boarding School building'),
    logoFit: 'cover',
    startYear: 2015,
    endYear: 2017,
    highlights: [
      'Winner of the intra-school quiz competition',
      'First place in drawing, second in poetry',
      'Good rank holder in the NCC program',
    ],
  },
]

// ---------------------------------------------------------------------------
// Projects — a short, high-impact list. (Add or remove more in the Studio at any time.)
// Links verified: Resume Builder's GitHub repo returned 404 (private/renamed), so it only has a live link.
// ---------------------------------------------------------------------------
const gh = (repo) => `https://github.com/ranad4508/${repo}`

const projects = [
  {
    id: 'resume-builder-ai', title: 'Resume Builder AI', tagline: 'AI-powered resume platform',
    year: 2025, categories: ['web', 'ai'], featured: true,
    summary: 'Generate professional resumes with AI assistance and a live preview.',
    details:
      'Resume Builder AI lets users generate professional resumes with AI assistance. Users enter their experience, education and skills, and the AI suggests content. It offers multiple templates, PDF export and customization options, built with Next.js for performance and API-route integration.',
    image: image('projects/resumebuilder', 'Screenshot of the Resume Builder AI editor with a live resume preview'),
    tech: ['Next.js', 'React', 'Tailwind CSS', 'OpenAI API'],
    liveUrl: 'https://resumebuilderai.vercel.app',
  },
  {
    id: 'gpt-3', title: 'GPT-3', tagline: 'Learning project',
    year: 2023, categories: ['web', 'ai'], featured: true,
    summary: "Exploring OpenAI's GPT-3 API through a clean React interface.",
    details:
      "A learning project exploring OpenAI's GPT-3 API, with demos of text generation, completion and conversation, all inside a clean React interface.",
    image: image('projects/gpt-3', 'Screenshot of the GPT-3 project landing page'),
    tech: ['React', 'Tailwind CSS', 'JavaScript', 'CSS3'],
    liveUrl: 'https://dineshgpt-3.netlify.app/',
    sourceUrl: gh('GPT-3-using-react'),
  },
  {
    id: 'emall', title: 'E-Mall', tagline: 'Mobile e-commerce app',
    year: 2023, categories: ['mobile'], featured: true,
    summary: 'A Flutter and Firebase shopping app with real-time updates.',
    details:
      'E-Mall is a modern e-commerce mobile app where users browse products, add items to a cart and check out. It uses Firestore for real-time database updates and Firebase for authentication, and a companion rider app lets delivery riders manage orders.',
    image: image('projects/emall', 'Screenshot of the E-Mall mobile app home screen'),
    tech: ['Flutter', 'Dart', 'Firebase', 'Firestore', 'Android Studio'],
    sourceUrl: gh('ecommerce_flutter'),
  },
  {
    id: 'job-sathi', title: 'Job Sathi', tagline: 'Job portal app',
    year: 2023, categories: ['mobile'], featured: false,
    summary: 'An Android job portal for seekers and employers, backed by PHP.',
    details:
      'A job portal for job seekers and employers with job listings, applications and resume uploads. The backend runs on PHP and MySQL; the Android frontend is written in Java and XML.',
    image: image('projects/job-sathi', 'Screenshot of the Job Sathi Android app'),
    tech: ['Java', 'XML', 'Gradle', 'PHP', 'MySQL'],
    sourceUrl: gh('job_portal_android'),
  },
  {
    id: 'nextgen', title: 'NextGen', tagline: 'E-learning system',
    year: 2022, categories: ['web'], featured: false,
    summary: 'A PHP e-learning platform for instructors and students.',
    details:
      'An e-learning system where instructors create courses and students enroll and learn at their own pace, with video lectures, quizzes, assignments and a discussion forum.',
    image: image('projects/nextgen', 'Screenshot of the NextGen e-learning platform'),
    tech: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'Ajax', 'jQuery'],
    sourceUrl: gh('ProjectI_NextGen'),
  },
  {
    id: 'gadgethub', title: 'GadgetHub', tagline: 'E-commerce system',
    year: 2022, categories: ['web'], featured: false,
    summary: 'A PHP storefront for electronic gadgets, with an admin panel.',
    details:
      'An e-commerce platform for electronic gadgets with product listings, user authentication, a shopping cart, checkout and order tracking. The admin panel manages products and orders.',
    image: image('projects/gadgethub', 'Screenshot of the GadgetHub storefront'),
    tech: ['PHP', 'MySQL', 'JavaScript', 'jQuery', 'Bootstrap', 'Ajax'],
    sourceUrl: gh('GadgetHub'),
  },
].map(({ id, ...rest }) => ({ _id: `project-${id}`, _type: 'project', ...rest }))

// ---------------------------------------------------------------------------
// Certificates — titles, dates and durations copied from the certificates themselves.
// ---------------------------------------------------------------------------
const cert = (id, fields) => ({
  _id: `certificate-${id}`,
  _type: 'certificate',
  thumbFocusY: 0,
  ...fields,
})

const certificates = [
  cert('aws-cloud-practitioner', {
    title: 'Ultimate AWS Certified Cloud Practitioner (CLF-C02)',
    issuer: 'Udemy · Stephane Maarek',
    issueDate: '2026-01-26',
    image: image('certificates/aws-cloud-practitioner', 'Udemy certificate of completion for the Ultimate AWS Certified Cloud Practitioner (CLF-C02) course'),
    description:
      'Certificate of completion for the 14.5-hour Ultimate AWS Certified Cloud Practitioner (CLF-C02) course, building foundations in AWS cloud concepts.',
    skills: ['AWS', 'Cloud concepts', 'CLF-C02'],
    duration: '14.5 hours',
    kind: 'Certificate of completion',
    credentialUrl: 'https://ude.my/UC-b61a540c-6249-43c4-8514-70a2bf228b2e',
  }),
  cert('git', {
    title: 'Git Training',
    issuer: 'Simplilearn | SkillsUP',
    issueDate: '2024-05-24',
    image: image('certificates/git', 'Simplilearn SkillUP certificate of completion for Git Training'),
    description: 'Certificate of completion for the online Git Training course.',
    skills: ['Git'],
  }),
  cert('python-pandas-numpy', {
    title: 'Mastering Python, Pandas, NumPy for Absolute Beginners',
    issuer: 'Udemy',
    issueDate: '2024-05-18',
    image: image('certificates/python-pandas-numpy', 'Udemy certificate of completion for Mastering Python, Pandas, NumPy for Absolute Beginners'),
    description: 'Certificate of completion for a 6.5-hour beginner course on Python, Pandas and NumPy.',
    skills: ['Python', 'Pandas', 'NumPy'],
    duration: '6.5 hours',
  }),
  cert('php-mysql', {
    title: 'PHP & MySQL — Certification Course for Beginners',
    issuer: 'YOU ACCEL Career & Learning Network',
    issueDate: '2022-11-25',
    image: image('certificates/php-mysql', 'YOU ACCEL certificate for the PHP & MySQL certification course for beginners'),
    description: 'Beginner certification course covering PHP and MySQL.',
    skills: ['PHP', 'MySQL'],
    thumbFocusY: 64,
  }),
  cert('js-bootstrap-php', {
    title: 'JavaScript, Bootstrap, PHP — Certification Course for Beginners',
    issuer: 'YOU ACCEL Career & Learning Network',
    issueDate: '2022-11-25',
    image: image('certificates/js-bootstrap-php', 'YOU ACCEL certificate for the JavaScript, Bootstrap, PHP certification course for beginners'),
    description: 'Beginner certification course covering JavaScript, Bootstrap and PHP.',
    skills: ['JavaScript', 'Bootstrap', 'PHP'],
    thumbFocusY: 64,
  }),
  cert('js-jquery-react', {
    title: 'Complete JavaScript, jQuery and React Bootcamp — Hands-On',
    issuer: 'YOU ACCEL Career & Learning Network',
    issueDate: '2022-11-25',
    image: image('certificates/js-jquery-react', 'YOU ACCEL certificate for the Complete JavaScript, jQuery and React Bootcamp'),
    description: 'Hands-on bootcamp covering JavaScript, jQuery and React.',
    skills: ['JavaScript', 'jQuery', 'React'],
    thumbFocusY: 64,
  }),
  cert('frontend', {
    title: 'Frontend / Web Designing',
    issuer: 'School of Information Technologies',
    issueDate: '2022-04-17',
    image: image('certificates/frontend', 'School of Information Technologies certificate for Frontend / Web Designing'),
    description: 'A 35-hour professional IT course on Frontend / Web Designing, held 10 January – 15 April 2022.',
    skills: ['Frontend', 'Web design'],
    duration: '35 hours',
    thumbFocusY: 32,
  }),
]

// ---------------------------------------------------------------------------
// Cloudinary picker config — the plugin reads these from a private document. (The API *key* is a
// public identifier; the API *secret* is never stored in Sanity.)
// ---------------------------------------------------------------------------
const cloudinarySecrets = {
  _id: 'secrets.cloudinary',
  _type: 'pluginSecrets',
  secrets: { cloudName: CLOUD, apiKey: process.env.CLOUDINARY_API_KEY ?? '' },
}

export const seedDocuments = [
  profile,
  about,
  ...skillCategories,
  ...experience,
  ...education,
  ...projects,
  ...certificates,
  ...(cloudinarySecrets.secrets.apiKey ? [cloudinarySecrets] : []),
]
