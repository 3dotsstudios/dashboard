import { sub } from 'date-fns'

export default eventHandler(async () => {
  const now = new Date()

  return {
    deviceDistribution: {
      mobile: 8,
      desktop: 14,
      tablet: 2
    },
    clickStats: {
      telegram: 342,
      discord: 287,
      browser: 891
    },
    recentSessions: [
      { id: 1, username: 'user_alpha', timestamp: sub(now, { minutes: 3 }).toISOString() },
      { id: 2, username: 'user_bravo', timestamp: sub(now, { minutes: 12 }).toISOString() },
      { id: 3, username: 'user_echo', timestamp: sub(now, { hours: 1 }).toISOString() },
      { id: 4, username: 'user_foxtrot', timestamp: sub(now, { hours: 2 }).toISOString() },
      { id: 5, username: 'user_hotel', timestamp: sub(now, { hours: 4 }).toISOString() }
    ]
  }
})
