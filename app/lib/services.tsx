import type { ReactNode } from 'react'
import type { IconType } from 'react-icons'
import {
  FaBrain,
  FaCode,
  FaCog,
  FaCss3Alt,
  FaDatabase,
  FaGem,
  FaHtml5,
  FaJsSquare,
  FaMicrochip,
  FaMobileAlt,
  FaPython,
  FaReact,
  FaRobot,
  FaServer,
} from 'react-icons/fa'

export interface IServiceCard {
  slug: string
  href: string
  num: string
  title: string
  description: string
}

export interface IServiceIcon {
  Icon: IconType
  color: string
}

export interface IServiceContent {
  slug: string
  tagline: string
  icons: IServiceIcon[]
  statement: ReactNode
  listLead: string
  items: string[]
  contact: ReactNode
  closer: string
}

export const serviceCards: IServiceCard[] = [
  {
    slug: 'i-build-websites',
    href: '/i-build-websites',
    num: '[01]',
    title: 'Modern Websites',
    description: 'Fast, responsive, and user-friendly websites that convert visitors into customers.',
  },
  {
    slug: 'i-build-ror-apps',
    href: '/i-build-ror-apps',
    num: '[02]',
    title: 'Ruby on Rails Applications',
    description: 'Scalable, maintainable Rails applications built with best practices.',
  },
  {
    slug: 'i-am-a-software-developer',
    href: '/i-am-a-software-developer',
    num: '[03]',
    title: 'Custom Software Solutions',
    description: 'Tailored software development to solve your unique business challenges.',
  },
  {
    slug: 'i-am-an-ai-software-developer',
    href: '/i-am-an-ai-software-developer',
    num: '[04]',
    title: 'AI & Machine Learning',
    description: 'Intelligent systems and ML models that transform data into actionable insights.',
  },
]

export const services: Record<string, IServiceContent> = {
  'i-build-websites': {
    slug: 'i-build-websites',
    tagline: 'Software engineer with a passion for building and maintaining high quality software.',
    icons: [
      { Icon: FaHtml5, color: '#ff7a4d' },
      { Icon: FaCss3Alt, color: '#4aa8ff' },
      { Icon: FaReact, color: '#61dbfb' },
      { Icon: FaMobileAlt, color: '#6bd36f' },
    ],
    statement: <>Don&apos;t regret losing those <strong>next thousand customers</strong> because of a poorly built website.</>,
    listLead: 'There are many reasons why a website can fail:',
    items: [
      'The website is too slow',
      'The website is too complex',
      'The website is too hard to use',
      "The website isn't mobile friendly",
      "The website isn't accessible",
      'The website has a poor design',
    ],
    contact: <>I&apos;m <strong>always</strong> looking for new ways to improve my skills and knowledge. If you have any questions or suggestions, feel free to reach out to me with questions or an inquiry about your site using any of the methods below.</>,
    closer: 'Make the choice to build something great.',
  },
  'i-build-ror-apps': {
    slug: 'i-build-ror-apps',
    tagline: 'Ruby on Rails developer with a passion for building robust, scalable web applications.',
    icons: [
      { Icon: FaGem, color: '#ff5a52' },
      { Icon: FaDatabase, color: '#5b9bd5' },
      { Icon: FaServer, color: '#ff8a5c' },
      { Icon: FaCog, color: '#c28a4e' },
    ],
    statement: <>Don&apos;t let your <strong>Ruby on Rails application</strong> become a bottleneck for your business growth.</>,
    listLead: 'Common Rails application challenges:',
    items: [
      'Slow database queries and N+1 problems',
      'Poorly structured models and business logic',
      'Inadequate testing coverage',
      'Security vulnerabilities',
      'Performance bottlenecks at scale',
      'Technical debt accumulation',
    ],
    contact: <>I&apos;m always looking for new ways to improve my Rails expertise. If you have any questions about Ruby on Rails development or need help with your application, feel free to reach out using any of the methods below.</>,
    closer: 'Build Rails applications that scale with confidence.',
  },
  'i-am-a-software-developer': {
    slug: 'i-am-a-software-developer',
    tagline: 'Full-stack software developer dedicated to crafting elegant solutions to complex problems.',
    icons: [
      { Icon: FaReact, color: '#61dbfb' },
      { Icon: FaJsSquare, color: '#f0db4f' },
      { Icon: FaCode, color: '#fff' },
      { Icon: FaPython, color: '#5b8fc7' },
    ],
    statement: <>Don&apos;t let <strong>technical debt</strong> and poor architecture hold your software back from reaching its full potential.</>,
    listLead: 'Signs your software needs attention:',
    items: [
      'Code is difficult to maintain and extend',
      'Frequent bugs in production',
      'Poor test coverage or no tests at all',
      'Slow development cycles',
      'Performance issues and bottlenecks',
      'Lack of proper documentation',
    ],
    contact: <>I&apos;m always passionate about software development best practices and clean code principles. If you&apos;re looking for a software developer or need technical consultation, I&apos;d love to connect using any of the methods below.</>,
    closer: 'Build software with confidence.',
  },
  'i-am-an-ai-software-developer': {
    slug: 'i-am-an-ai-software-developer',
    tagline: 'AI software developer with a passion for building intelligent systems that solve real-world problems.',
    icons: [
      { Icon: FaRobot, color: '#2fd3e6' },
      { Icon: FaBrain, color: '#c46bd6' },
      { Icon: FaCode, color: '#6bd36f' },
      { Icon: FaMicrochip, color: '#ffb020' },
    ],
    statement: <>Don&apos;t let your <strong>AI project</strong> fail due to poor implementation and lack of expertise.</>,
    listLead: 'Common AI project challenges:',
    items: [
      'Poor data quality and preprocessing',
      'Overfitting and model selection issues',
      'Scalability and performance bottlenecks',
      'Lack of model interpretability',
      'Ethical considerations and bias',
      'Integration with existing systems',
    ],
    contact: <>I&apos;m passionate about pushing the boundaries of what&apos;s possible with AI. If you have questions about machine learning, need help with an AI project, or want to discuss how intelligent systems can transform your business, I&apos;d love to hear from you.</>,
    closer: 'Build AI solutions that deliver real business value.',
  },
}
