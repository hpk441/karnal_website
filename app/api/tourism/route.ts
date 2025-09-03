import { NextResponse } from 'next/server';

export async function GET() {
  const data = [
    {
      id: 1,
      name: "Karna Lake",
      description: "A picturesque lake with opportunities for boating and enjoying the natural surroundings.",
      image: "/tourism/karna-lake.png",
      lat: 29.6804,
      lon: 76.9905,
      address: "Karna Lake, Karnal",
      category: "Nature",
      mapUrl: "https://maps.google.com/?q=29.6804,76.9905"
    },
    {
      id: 2,
      name: "Karnal Cantonment Church Tower",
      description: "A historical landmark from the British era with impressive colonial architecture.",
      image: "/tourism/church-tower.png",
      lat: 29.6890,
      lon: 76.9864,
      address: "Cantonment Area, Karnal",
      category: "Historic",
      mapUrl: "https://maps.google.com/?q=29.6890,76.9864"
    },
    {
      id: 3,
      name: "Kos Minar",
      description: "A historical milestone on the old Mughal Grand Trunk Road.",
      image: "/tourism/kos-minar.png",
      lat: 29.6821,
      lon: 76.9988,
      address: "Near Old GT Road, Karnal",
      category: "Historic",
      mapUrl: "https://maps.google.com/?q=29.6821,76.9988"
    },
    {
      id: 4,
      name: "Gurudwara Manji Sahib",
      description: "A significant Sikh shrine associated with Guru Nanak Dev Ji, known for its historical and religious importance.",
      image: "/tourism/manji-sahib.png",
      lat: 29.6787,
      lon: 76.9993,
      address: "Gurudwara Manji Sahib, Karnal",
      category: "Religious",
      mapUrl: "https://maps.google.com/?q=29.6787,76.9993"
    },
    
    {
      id: 6,
      name: "Kalandar Shah's Tomb",
      description: "A historic tomb with intricate Islamic architecture, dedicated to the revered Sufi saint Syed Kalander Shah.",
      image: "/tourism/kalandar-shah.png",
      lat: 29.6847,
      lon: 76.9973,
      address: "Old GT Road, Karnal",
      category: "Historic",
      mapUrl: "https://maps.google.com/?q=29.6847,76.9973"
    },
    {
      id: 7,
      name: "Durga Bhavani Temple",
      description: "A serene temple dedicated to Goddess Durga, especially popular during Navratri festivals.",
      image: "/tourism/durga-temple.png",
      lat: 29.6810,
      lon: 76.9939,
      address: "Near Karan Vihar, Karnal",
      category: "Religious",
      mapUrl: "https://maps.google.com/?q=29.6810,76.9939"
    },
    {
      id: 8,
      name: "Atal Park",
      description: "A clean and green urban park with walking paths, play areas, and water fountains. Perfect for families and fitness lovers.",
      image: "/tourism/atal-park.png",
      lat: 29.6968,
      lon: 76.9942,
      address: "Sector 6, Karnal",
      category: "Park",
      mapUrl: "https://maps.google.com/?q=29.6968,76.9942"
    },
    {
      id: 9,
      name: "Cantonment Garden",
      description: "A peaceful garden area in the cantonment zone, great for evening walks and relaxation.",
      image: "/tourism/cantt-garden.png",
      lat: 29.6913,
      lon: 76.9842,
      address: "Karnal Cantt, Karnal",
      category: "Garden",
      mapUrl: "https://maps.google.com/?q=29.6913,76.9842"
    },
    {
      id: 10,
      name: "Mirza Ghalib Library",
      description: "A public library with a large collection of books, ideal for students and readers.",
      image: "/tourism/ghalib-library.png",
      lat: 29.6942,
      lon: 76.9908,
      address: "Near Civil Lines, Karnal",
      category: "Educational",
      mapUrl: "https://maps.google.com/?q=29.6942,76.9908"
    }
  ];

  return NextResponse.json(data);
}
