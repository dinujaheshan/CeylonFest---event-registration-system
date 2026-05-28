import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Event from '@/lib/models/Event';

const sampleEvents = [
  {
    title: 'Kandy Esala Perahera 2025',
    description: 'The grand Esala Perahera is one of the oldest and most colorful pageants in Sri Lanka. This magnificent procession features beautifully decorated elephants, traditional dancers, fire acrobats, and flag bearers parading through the streets of Kandy, honoring the Sacred Tooth Relic of the Buddha.',
    date: new Date('2025-08-12'),
    time: '07:00 PM',
    venue: 'Kandy City Center',
    location: 'Kandy, Central Province',
    category: 'Cultural',
    capacity: 5000,
    price: 0,
    imageUrl: '/images/events/perahera.png',
    featured: true,
    status: 'upcoming',
    organizer: 'Kandy Cultural Committee',
    contactEmail: 'perahera@kandy.lk',
    contactPhone: '+94 81 222 3456',
  },
  {
    title: 'Vesak Lantern Festival Colombo',
    description: 'Celebrate Vesak, the most sacred day in the Buddhist calendar, with a stunning display of lanterns, pandols, and dansalas across Colombo. Join thousands in celebrating the birth, enlightenment, and passing of Lord Buddha with beautiful illuminations lighting up the entire city.',
    date: new Date('2025-05-12'),
    time: '06:00 PM',
    venue: 'Viharamahadevi Park',
    location: 'Colombo 07, Western Province',
    category: 'Religious',
    capacity: 10000,
    price: 0,
    imageUrl: '/images/events/vesak.png',
    featured: true,
    status: 'upcoming',
    organizer: 'Colombo Municipal Council',
    contactEmail: 'vesak@colombo.lk',
    contactPhone: '+94 11 269 1234',
  },
  {
    title: 'Sri Lanka Tech Summit 2025',
    description: 'The premier technology conference in Sri Lanka bringing together tech enthusiasts, developers, entrepreneurs, and industry leaders. Featuring keynotes from global tech giants, workshops on AI, blockchain, and cloud computing, plus networking opportunities with Sri Lanka\'s top technology professionals.',
    date: new Date('2025-09-20'),
    time: '09:00 AM',
    venue: 'BMICH',
    location: 'Colombo 07, Western Province',
    category: 'Technology',
    capacity: 2000,
    price: 2500,
    imageUrl: '/images/events/tech_summit.png',
    featured: true,
    status: 'upcoming',
    organizer: 'Sri Lanka ICT Industry Association',
    contactEmail: 'info@sltechsummit.lk',
    contactPhone: '+94 11 234 5678',
  },
  {
    title: 'Galle Literary Festival 2025',
    description: 'An internationally acclaimed celebration of literature, ideas, and creativity held within the majestic setting of the 17th-century Galle Fort. Meet world-renowned authors, attend writing workshops, poetry readings, and cultural performances in one of Sri Lanka\'s most beautiful historic settings.',
    date: new Date('2025-01-25'),
    time: '10:00 AM',
    venue: 'Galle Fort',
    location: 'Galle, Southern Province',
    category: 'Art',
    capacity: 800,
    price: 1500,
    imageUrl: '/images/events/galle_literary.png',
    featured: false,
    status: 'upcoming',
    organizer: 'Galle Fort Foundation',
    contactEmail: 'info@galleliteraryfestival.com',
    contactPhone: '+94 91 222 1234',
  },
  {
    title: 'Sri Lanka Cricket World Cup Watch Party',
    description: 'Join thousands of passionate cricket fans for the ultimate watch party experience as Sri Lanka battles the best cricket teams in the world. Giant screens, live commentary, food stalls with local favorites, and an electric atmosphere that only Sri Lankan cricket fans can create!',
    date: new Date('2025-10-15'),
    time: '02:00 PM',
    venue: 'R. Premadasa International Cricket Stadium',
    location: 'Colombo 08, Western Province',
    category: 'Sports',
    capacity: 35000,
    price: 500,
    imageUrl: '/images/events/cricket.png',
    featured: true,
    status: 'upcoming',
    organizer: 'Sri Lanka Cricket Board',
    contactEmail: 'tickets@cricketsl.lk',
    contactPhone: '+94 11 269 7890',
  },
  {
    title: 'Colombo Food & Wine Festival',
    description: 'A gastronomic journey through the rich and diverse culinary heritage of Sri Lanka and the world. Experience authentic Sri Lankan spices, seafood curries, hoppers, and kottu alongside international cuisines, paired with fine wines and craft cocktails in the heart of Colombo.',
    date: new Date('2025-11-08'),
    time: '05:00 PM',
    venue: 'Galle Face Green',
    location: 'Colombo 03, Western Province',
    category: 'Food',
    capacity: 3000,
    price: 1000,
    imageUrl: '/images/events/food_festival.png',
    featured: false,
    status: 'upcoming',
    organizer: 'Colombo Events Pvt Ltd',
    contactEmail: 'info@colombofoodfest.lk',
    contactPhone: '+94 11 456 7890',
  },
  {
    title: 'Nallur Kanthasamy Temple Festival',
    description: 'The grand Nallur Kanthasamy Kovil Festival is one of the most important Hindu festivals in Sri Lanka, celebrated for 25 days in the ancient city of Jaffna. Witness colorful processions, traditional music, and the devout worship that draws thousands of pilgrims from across Sri Lanka and the world.',
    date: new Date('2025-08-01'),
    time: '05:00 AM',
    venue: 'Nallur Kanthasamy Kovil',
    location: 'Jaffna, Northern Province',
    category: 'Religious',
    capacity: 20000,
    price: 0,
    imageUrl: '/images/events/nallur.png',
    featured: false,
    status: 'upcoming',
    organizer: 'Nallur Temple Committee',
    contactEmail: 'nallur@kovil.lk',
    contactPhone: '+94 21 222 3456',
  },
  {
    title: 'Sri Lanka Music Awards 2025',
    description: 'The biggest night in Sri Lankan music celebrating the best artists, bands, and songs of the year. A spectacular evening of live performances, award presentations, and after-parties featuring both traditional Sinhala music legends and modern pop, hip-hop, and fusion artists.',
    date: new Date('2025-12-05'),
    time: '07:00 PM',
    venue: 'BMICH Bandaranaike Hall',
    location: 'Colombo 07, Western Province',
    category: 'Music',
    capacity: 1500,
    price: 3000,
    imageUrl: '/images/events/music_awards.png',
    featured: false,
    status: 'upcoming',
    organizer: 'Sri Lanka Music Foundation',
    contactEmail: 'awards@slmusicfoundation.lk',
    contactPhone: '+94 11 234 1111',
  },
];

export async function GET(request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const force = searchParams.get('force') === 'true';

    if (force) {
      await Event.deleteMany({});
      await Event.insertMany(sampleEvents);
      return NextResponse.json({ success: true, message: `Database cleared and re-seeded with ${sampleEvents.length} Sri Lankan events successfully` });
    }

    const count = await Event.countDocuments();
    if (count > 0) {
      return NextResponse.json({ success: false, message: 'Database already seeded. Use ?force=true to reset and re-seed.' });
    }
    await Event.insertMany(sampleEvents);
    return NextResponse.json({ success: true, message: `Seeded ${sampleEvents.length} Sri Lankan events` });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
