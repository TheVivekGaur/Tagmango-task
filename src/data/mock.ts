export type DayStatus = 'active' | 'completed' | 'locked'

export type DayItemData = {
  id: number
  label: string
  status: DayStatus
}

export type PostData = {
  author: string
  timestamp: string
  avatarUrl: string
  body: string
  mediaUrl?: string
  reactionsCount?: number
  commentsCount?: string
}

export const challengeDays: DayItemData[] = [
  { id: 1, label: 'Day - 1', status: 'completed' },
  { id: 2, label: 'Day - 2', status: 'locked' },
  { id: 3, label: 'Day - 3', status: 'locked' },
  { id: 4, label: 'Day - 4', status: 'locked' },
  { id: 5, label: 'Day - 5', status: 'locked' },
  { id: 6, label: 'Day - 6', status: 'locked' },
  { id: 7, label: 'Day - 7', status: 'locked' },
  { id: 8, label: 'Day - 8', status: 'locked' },
  { id: 9, label: 'Day - 9', status: 'locked' },
]

export const submissionPost: PostData = {
  author: 'Ashraf Idrishi',
  timestamp: '1s',
  avatarUrl: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=120&q=80',
  body: "Today's challenge workout completed-feeling stronger already",
  mediaUrl: 'https://images.unsplash.com/photo-1599058918144-1ffabb6ab9a0?auto=format&fit=crop&w=1200&q=80',
  reactionsCount: 18,
  commentsCount: '10 Comments',
}

export const subscriberPost: PostData = {
  author: 'Russell Brunson',
  timestamp: '3 hrs ago',
  avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=120&q=80',
  body: 'This 9-day fitness challenge is designed to help you build consistency, boost energy, and feel stronger-one day at a time. Each day comes with a simple, achievable fitness task that fits easily into your routine, no matter your current fitness level.',
}

export const subscriberChecklist = [
  'Minimum 20 minutes of sit-up',
  'Mention Intensity',
  'Upload Media (Optional)',
]
