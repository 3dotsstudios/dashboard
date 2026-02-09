import { sub } from 'date-fns'

const notifications = [{
  id: 1,
  unread: true,
  sender: {
    name: 'System'
  },
  body: 'Container user_charlie was stopped unexpectedly',
  date: sub(new Date(), { minutes: 7 }).toISOString()
}, {
  id: 2,
  sender: {
    name: 'user_alpha'
  },
  body: 'New session started on port 9001',
  date: sub(new Date(), { hours: 1 }).toISOString()
}, {
  id: 3,
  unread: true,
  sender: {
    name: 'System'
  },
  body: 'Port conflict detected on 9004',
  date: sub(new Date(), { hours: 3 }).toISOString()
}, {
  id: 4,
  sender: {
    name: 'user_bravo'
  },
  body: 'Container restarted successfully',
  date: sub(new Date(), { hours: 3 }).toISOString()
}, {
  id: 5,
  sender: {
    name: 'System'
  },
  body: 'High memory usage detected on container user_echo',
  date: sub(new Date(), { hours: 7 }).toISOString()
}, {
  id: 6,
  sender: {
    name: 'user_foxtrot'
  },
  body: 'Session cookies exported',
  date: sub(new Date(), { days: 1, hours: 3 }).toISOString()
}, {
  id: 7,
  unread: true,
  sender: {
    name: 'System'
  },
  body: 'New mobile device connected from 192.168.1.45',
  date: sub(new Date(), { days: 2 }).toISOString()
}, {
  id: 8,
  sender: {
    name: 'user_hotel'
  },
  body: 'Container started on port 9008',
  date: sub(new Date(), { days: 3 }).toISOString()
}, {
  id: 9,
  unread: true,
  sender: {
    name: 'System'
  },
  body: 'IP restriction updated for kiosk network',
  date: sub(new Date(), { days: 4 }).toISOString()
}, {
  id: 10,
  sender: {
    name: 'user_india'
  },
  body: 'Session timeout after 30 minutes of inactivity',
  date: sub(new Date(), { days: 5 }).toISOString()
}]

export default eventHandler(async () => {
  return notifications
})
