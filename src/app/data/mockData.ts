import { Resource, User } from '../types';

export const mockUser: User = {
  id: '1',
  name: 'Sarah Johnson',
  email: 'sarah.johnson@university.edu',
  role: 'student',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
};

export const mockResources: Resource[] = [
  {
    id: '1',
    title: 'Introduction to Computer Science',
    category: 'textbook',
    description: 'A comprehensive introduction to computer science fundamentals, covering algorithms, data structures, and programming paradigms.',
    author: 'Dr. Michael Chen',
    year: 2023,
    subject: 'Computer Science',
    tags: ['Programming', 'Algorithms', 'Data Structures'],
    downloadUrl: '#',
    coverImage: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=500&fit=crop',
    fileSize: '15.2 MB',
    rating: 4.5,
    reviews: [
      {
        id: 'r1',
        userId: '2',
        userName: 'John Smith',
        rating: 5,
        comment: 'Excellent resource! Very comprehensive and easy to understand.',
        date: '2024-01-15'
      }
    ]
  },
  {
    id: '2',
    title: 'Advanced Machine Learning Techniques',
    category: 'research-paper',
    description: 'An in-depth exploration of state-of-the-art machine learning algorithms and their applications in real-world scenarios.',
    author: 'Prof. Emily Rodriguez',
    year: 2024,
    subject: 'Artificial Intelligence',
    tags: ['Machine Learning', 'AI', 'Deep Learning'],
    downloadUrl: '#',
    coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=500&fit=crop',
    fileSize: '8.7 MB',
    rating: 4.8,
    reviews: []
  },
  {
    id: '3',
    title: 'Organic Chemistry Study Guide',
    category: 'study-guide',
    description: 'Complete study guide for organic chemistry with practice problems, reaction mechanisms, and exam preparation tips.',
    author: 'Dr. Amanda Williams',
    year: 2023,
    subject: 'Chemistry',
    tags: ['Chemistry', 'Organic', 'Study Guide'],
    downloadUrl: '#',
    coverImage: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&h=500&fit=crop',
    fileSize: '12.3 MB',
    rating: 4.6,
    reviews: [
      {
        id: 'r2',
        userId: '3',
        userName: 'Lisa Chen',
        rating: 5,
        comment: 'This guide helped me ace my organic chemistry exam!',
        date: '2024-02-01'
      }
    ]
  },
  {
    id: '4',
    title: 'Modern Physics: Quantum Mechanics',
    category: 'textbook',
    description: 'Comprehensive textbook covering quantum mechanics, wave-particle duality, and modern physics concepts.',
    author: 'Dr. Robert Thompson',
    year: 2023,
    subject: 'Physics',
    tags: ['Physics', 'Quantum Mechanics', 'Modern Physics'],
    downloadUrl: '#',
    coverImage: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=500&fit=crop',
    fileSize: '18.5 MB',
    rating: 4.7,
    reviews: []
  },
  {
    id: '5',
    title: 'Data Analysis and Visualization',
    category: 'research-paper',
    description: 'Research paper exploring modern data analysis techniques and visualization methods for big data.',
    author: 'Dr. Jennifer Lee',
    year: 2024,
    subject: 'Data Science',
    tags: ['Data Science', 'Visualization', 'Analytics'],
    downloadUrl: '#',
    coverImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=500&fit=crop',
    fileSize: '6.4 MB',
    rating: 4.4,
    reviews: []
  },
  {
    id: '6',
    title: 'Calculus II Exam Preparation',
    category: 'study-guide',
    description: 'Study guide with solved problems and strategies for Calculus II final exam preparation.',
    author: 'Prof. David Martinez',
    year: 2023,
    subject: 'Mathematics',
    tags: ['Calculus', 'Mathematics', 'Exam Prep'],
    downloadUrl: '#',
    coverImage: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&h=500&fit=crop',
    fileSize: '9.8 MB',
    rating: 4.9,
    reviews: []
  },
  {
    id: '7',
    title: 'Environmental Science and Sustainability',
    category: 'textbook',
    description: 'Exploring environmental challenges, climate change, and sustainable solutions for the future.',
    author: 'Dr. Maria Garcia',
    year: 2024,
    subject: 'Environmental Science',
    tags: ['Environment', 'Sustainability', 'Climate'],
    downloadUrl: '#',
    coverImage: 'https://images.unsplash.com/photo-1569163139394-de4798aa62b6?w=400&h=500&fit=crop',
    fileSize: '14.1 MB',
    rating: 4.5,
    reviews: []
  },
  {
    id: '8',
    title: 'Behavioral Psychology Research',
    category: 'research-paper',
    description: 'Contemporary research on behavioral psychology, cognitive processes, and human behavior patterns.',
    author: 'Prof. James Wilson',
    year: 2023,
    subject: 'Psychology',
    tags: ['Psychology', 'Behavior', 'Research'],
    downloadUrl: '#',
    coverImage: 'https://images.unsplash.com/photo-1472746307439-fbb9ea46eb5c?w=400&h=500&fit=crop',
    fileSize: '7.2 MB',
    rating: 4.3,
    reviews: []
  }
];

export const subjects = [
  'All Subjects',
  'Computer Science',
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Psychology',
  'Environmental Science',
  'Data Science',
  'Artificial Intelligence'
];

export const categories = [
  { value: 'all', label: 'All Types' },
  { value: 'textbook', label: 'Textbooks' },
  { value: 'research-paper', label: 'Research Papers' },
  { value: 'study-guide', label: 'Study Guides' }
];
