import type { AvatarProps } from '@nuxt/ui'

export type ContainerStatus = 'running' | 'stopped' | 'unknown'

export interface GeoLocation {
  lat: number
  lng: number
  city: string
  country: string
}

export interface HoudiniUser {
  id: number
  name: string
  sessionInfo: string
  status: ContainerStatus
  port: number
  location?: GeoLocation
}

export interface KioskStats {
  totalUsers: number
  runningContainers: number
  totalSessions: number
  mobileDevices: number
}

export interface DeviceDistribution {
  mobile: number
  desktop: number
  tablet: number
}

export interface ClickStats {
  telegram: number
  discord: number
  browser: number
}

export interface RecentSession {
  id: number
  username: string
  timestamp: string
}

export interface AnalyticsData {
  deviceDistribution: DeviceDistribution
  clickStats: ClickStats
  recentSessions: RecentSession[]
}

export interface Stat {
  title: string
  icon: string
  value: number | string
  variation: number
  formatter?: (value: number) => string
}

export interface Member {
  name: string
  username: string
  role: 'member' | 'owner'
  avatar: AvatarProps
}

export interface Notification {
  id: number
  unread?: boolean
  sender: {
    name: string
    avatar?: AvatarProps
  }
  body: string
  date: string
}
