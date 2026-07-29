// Ambient Asset Module Declarations
declare module '*.png';
declare module '*.jpg';

// Global Data Contracts
interface UserAccount {
  id: string;
  email: string;
  username: string;
}

interface CommentItem {
  id: string;
  user: string;
  text: string;
  avatarColor: string;
}

interface VideoItem {
  id: string;
  videoUrl: string;
  user: string;
  description: string;
  likes: number;
  comments: number;
  isLiked: boolean;
}

