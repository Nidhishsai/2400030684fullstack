export interface Resource {
  id: string;
  title: string;
  category: 'textbook' | 'research-paper' | 'study-guide';
  description: string;
  author: string;
  year: number;
  subject: string;
  tags: string[];
  downloadUrl: string;
  coverImage: string;
  fileSize: string;
  rating: number;
  reviews: Review[];
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'educator' | 'admin';
  avatar: string;
}
