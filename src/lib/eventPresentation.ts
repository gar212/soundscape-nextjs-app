type VenueLocation = {
  lat?: number
  lng?: number
} | null | undefined

export function formatEventDateTime(date: string | null | undefined) {
  if (!date) {
    return {
      eventDate: 'TBA',
      eventTime: '',
    }
  }

  const parsedDate = new Date(date)

  return {
    eventDate: parsedDate.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }),
    eventTime: parsedDate.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    }),
  }
}

export function getVenueMapUrls(location: VenueLocation) {
  const venueLat = location?.lat
  const venueLng = location?.lng
  const hasVenueLocation = typeof venueLat === 'number' && typeof venueLng === 'number'

  if (!hasVenueLocation) {
    return {
      mapEmbedUrl: null,
      mapDirectionsUrl: null,
    }
  }

  return {
    mapEmbedUrl: `https://maps.google.com/maps?q=${venueLat},${venueLng}&z=15&output=embed`,
    mapDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${venueLat},${venueLng}`,
  }
}
