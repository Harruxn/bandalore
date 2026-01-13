import { Project, Experience } from './types';

export const AVATAR_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuC0mwW7AZRfzRi9Ccw3AIMJj7GubxZdU4j3k7AiENfooLF1gqS_v3vrHs93sje0cq7CJS8btg7RG1Cv96rmgreEwkodniqi2TNLUU_GlYvquGQfBHmoMI17NE0q_QGHvKAixQi4IipLxy-Tm1yDUaQ2Dmv2yw8a8GLG9U0Ok2Lq5Sy6DDt8eOJRHqKr2SFDue1R1hENyHuHOJGrnOIm03lFdL90wDjae0rWSIoWj0qDgbeoAQ1HeV8BgvCThHI6uUAk2TyKDuHzPuiv";

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'AI Pathfinding Visualizer',
    description: 'A dynamic tool for visualizing A* and Dijkstra algorithms on custom grids.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6Rl0wlm632sgfixyBqb4jzevjlMTwujrmq7ANao-3-kRCXiOEpFhr4mbhCcJgKWRHaULcKhsqBN5M9BWoiACfIGJsygqI_87WHNdHeVpbZurX9y9518LdypFYg_hJzE9gQc3pm_M90FqHmZm27PtOemPpnA9gMUXPJ5aAXlMOb2LY9q2uxuhTj8Swn36D69V9iWCOCzeUk998iMJKkWOBcZYrHOsaff8LR1Q8o1lyV3VpVF7N6NdgtQF_0I2X5_th5AVoA0HNAVUX',
    tags: ['React', 'TypeScript', 'Tailwind'],
    featured: true,
    hasDemo: true,
    hasSource: true,
    category: 'React'
  },
  {
    id: '2',
    title: 'SecureCloud API',
    description: 'End-to-end encrypted storage backend with OAuth2 authentication and AWS S3.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDmwv2PVaDlgaWGlWyu0Cb1Ysbd6rQEn_el3huXPAkmLnedzX8ySabqi7CNP_3yHjmLC5NFQwVmjQF83MQNApQJQ8bavRZ3HC-uQly5_IGUec8DrdSh0P7w63Ykp7jZH7xcpqRv732XvYOXNp81qYKsfacsNMqMwkXcz2SAeA36U0-8pvHNBlKVEpHzVfeqpRXs2yGHwv7fSygnszot3If7mgItX134e4_TglFNAe8pcJZEJDH2lq31t8lVKOBWsyf3mo4_Fsk-0hos',
    tags: ['Python', 'FastAPI', 'PostgreSQL'],
    featured: true,
    hasDemo: false,
    hasSource: true,
    category: 'Python'
  },
  {
    id: '3',
    title: 'Neural Path Visualizer',
    description: 'Interactive 3D graph explorer utilizing A* pathfinding for massive datasets.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAK2L027Wu3DYvJDfiQ8caA6fQt1PiMxnjzNxYlPD54BUgMkMfOceTMGV2fxYj59c51uIwujHXqOEg_3XbHLXNxtrHrGGJoIC5_myTSMRkSy1A8MBHYxMFpPwBkBojezHExWCTsOI5gVjPipa4XrKJp19P8JhEE1koSuwNevbI0Vl9IW1t6jKvL9-sTJbb9QrINTrOgjNHVG8Y1I0JzbKdhbSp3nYHeDDZd9_HshxCHbrNKdRoSirrnGTSSL24OZg1wuqQo5nQbSgPA',
    tags: ['Python', 'Three.js', 'Web Worker'],
    featured: true,
    hasDemo: true,
    hasSource: true,
    category: 'Python'
  },
  {
    id: '4',
    title: 'Quantum Ledger API',
    description: 'High-throughput distributed ledger implemented with gRPC and Raft consensus.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMAePQFNUSf4M_eGT81xCrLHMtvOgRZsQqmjKzHAlbjQLJbDhfZXPFh9Djt7iyQVGKgwrixr34YaqnO9E7qcwCpSPqYdw88Q4ztr1PPc1WhGlRcLdNqY4tOKBnr0HMRK2hQvMaxOuvcVMtPlQjgmfbicQ1SaT7oA5i2EbwSXJnwKe7FmE95K9E8meFZdmoGWX-I3vKlqLEz52GzcDO9aHSsVVDh2ujh2dGjWEy0VoA24iQ_ZpLm1IBpmTpIRuQ25WIs43NzvrtNJBF',
    tags: ['Golang', 'Protobuf', 'Docker'],
    featured: false,
    hasDemo: false,
    hasSource: true,
    category: 'Golang'
  },
  {
    id: '5',
    title: 'Serverless IAM Shield',
    description: 'Scalable authentication microservice using AWS Lambda and Cognito.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlqwE6by4T1hm-yPR25AqrjbT4QSYWPEbXbOAAExJp0pcLxMFN6bGULKfgL9Gf_PV_bWkkD6pDhLouVKi5JhL6RGK-tViXzbrZuRUyK7iV38FoH98zek33M65yIfmDmrM9BdQE_QMXNrQuLm37-Vt5DTAAasMBqCAEAt0tTCQn6fqQOETSSmVON-HZZhBgWDHT6dwhE8yAPBiFaZhejjMpRPhRkySjkWTEziOebnloDGFbfKrXuw2WIC9ylNFRuNjMNugO_ymOUj5N',
    tags: ['AWS', 'TypeScript', 'DynamoDB'],
    featured: false,
    hasDemo: true,
    hasSource: true,
    category: 'AWS'
  }
];

export const EXPERIENCE_DATA: Experience[] = [
  {
    id: '1',
    role: 'B.S. in Computer Science',
    company: 'University of Computer Science',
    period: '2021 - Present',
    description: 'Specializing in Artificial Intelligence and Cloud Infrastructure. Dean\'s List 2022-2023.',
    type: 'Education',
    isCurrent: true
  },
  {
    id: '2',
    role: 'Software Engineering Intern',
    company: 'Tech Innovators Corp',
    period: 'Summer 2023',
    description: 'Developed scalable microservices.',
    tags: ['REACT', 'PYTHON', 'AWS'],
    type: 'Work',
    isCurrent: false
  },
  {
    id: '3',
    role: 'Science & Mathematics Track',
    company: 'Academic High School',
    period: '2017 - 2021',
    description: 'Graduated with High Honors. Captain of the Robotics Club.',
    type: 'Education',
    isCurrent: false
  }
];
