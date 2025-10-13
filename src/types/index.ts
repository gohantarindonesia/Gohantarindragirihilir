export interface Post {
  id: string;
  userName: string;
  userAvatar: string;
  time: string;
  text: string;
  imageUrl?: string;
  likes: number;
}
