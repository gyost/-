/**
 * Types definition for Mainland Connect Enterprise Dashboard
 */

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  title: string;
  department: string;
  phone: string;
  email: string;
  status: 'active' | 'leave' | 'meeting';
  roles?: string[];
  gender?: 'male' | 'female';
  departments?: string[];
}

export type NavItemKey =
  | 'dashboard'
  | 'workbench'
  | 'messages'
  | 'schedule'
  | 'logs'
  | 'approvals'
  | 'roster'
  | 'knowledge';

export interface NavItem {
  key: NavItemKey;
  label: string;
  icon: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  category: '重要' | '学习' | '行政' | '通知';
  time: string;
  publisher: string;
  pinned?: boolean;
  image?: string;
  attachments?: Array<{
    name: string;
    size: string;
    url: string;
  }>;
}

export interface AppItem {
  id: string;
  name: string;
  icon: string;
  color: string;
  category: string;
  starred?: boolean;
}

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'doing' | 'done';
  priority: 'high' | 'medium' | 'low';
  dueDate: string;
}

export interface DailyLog {
  id: string;
  author: string;
  authorTitle: string;
  authorAvatar: string;
  type: 'daily' | 'weekly' | 'monthly';
  date: string;
  content: {
    done: string; // 今日工作已完成
    todo: string; // 明日工作计划
    problems: string; // 协调与问题
  };
  likes: number;
  likedByMe?: boolean;
  comments: Array<{
    id: string;
    author: string;
    avatar: string;
    text: string;
    time: string;
  }>;
}

export interface ApprovalRequest {
  id: string;
  applicant: string;
  applicantAvatar: string;
  type: 'leave' | 'expense' | 'stamp' | 'overtime';
  typeName: string;
  details: string; // Stringified detail description
  time: string;
  status: 'pending' | 'approved' | 'rejected';
  amount?: string; // Optional money/days
}

export interface MessageItem {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  time: string;
  isMe?: boolean;
}

export interface ChatSession {
  id: string;
  contact: UserProfile;
  messages: MessageItem[];
  unread: boolean;
}
