// app/api/events/route.ts

export async function GET() {
  const events = [
    {
      id: '1',
      title: 'Karnal Music Festival',
      description: 'Live music event in Karnal.',
      address: 'Karan Stadium, Karnal',
      image: '/images/night.png',
      date: '2025-08-10',
      time: '6:00 PM',
    },
    {
      id: '2',
      title: 'Karnal Food Expo',
      description: 'Street food carnival with live cooking.',
      address: 'Sector 13, Karnal',
      image: '/images/food.png',
      date: '2025-08-12',
      time: '12:00 PM',
    },
    {
      id: '3',
      title: 'Startup Meet Karnal',
      description: 'Tech startups and investors networking.',
      address: 'NDRI Auditorium, Karnal',
      image: '/images/show.png',
      date: '2025-08-14',
      time: '10:00 AM',
    },
  ];

  // Add Google Search links for each event
  const eventsWithLinks = events.map((event) => ({
    ...event,
    mapUrl: `https://www.google.com/search?q=${encodeURIComponent(`${event.title} ${event.address}`)}`,
  }));

  return Response.json({ events: eventsWithLinks });
}
