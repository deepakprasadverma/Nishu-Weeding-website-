export type EventId = 'haldi' | 'mehendi' | 'sangeet' | 'wedding' | 'reception';

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface WeddingEvent {
  id: EventId;
  title: LocalizedText;
  subtitle: LocalizedText;
  dateISO: string; // YYYY-MM-DD
  startTime: string; // HH:mm 24h IST
  endTime: string; // HH:mm 24h IST
  displayDate: LocalizedText;
  displayTime: LocalizedText;
  venueName: LocalizedText;
  venueAddress: LocalizedText;
  dressCode: LocalizedText;
  palette: string[];
  image: string;
  description: LocalizedText;
  lat: number;
  lng: number;
}

export interface StoryMilestone {
  id: string;
  date: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
}

export interface HotelOption {
  name: string;
  distance: LocalizedText;
  tier: LocalizedText;
  notes: LocalizedText;
  bookingCode?: string;
  phone: string;
  mapUrl: string;
}

export interface FaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export const WEDDING_CONFIG = {
  couple: {
    bride: {
      firstName: { en: 'Ananya', hi: 'अनन्या' },
      fullName: { en: 'Ananya Sharma', hi: 'अनन्या शर्मा' },
      initials: 'A',
      parents: {
        en: 'Daughter of Smt. Kavita & Shri Rajeshwar Sharma',
        hi: 'श्रीमती कविता एवं श्री राजेश्वर शर्मा की सुपुत्री',
      },
      grandparents: {
        en: 'Granddaughter of Late Smt. Sushila & Shri Harihar Sharma',
        hi: 'स्व. श्रीमती सुशीला एवं श्री हरिहर शर्मा की पौत्री',
      },
      familyBlessing: {
        en: 'With the blessings of our elders and warmth of our entire Sharma parivaar from Udaipur & Delhi, we joyfully welcome you to celebrate Ananya’s new beginning.',
        hi: 'उदयपुर और दिल्ली के हमारे समस्त शर्मा परिवार एवं बड़ों के आशीर्वाद के साथ, हम अनन्या के नए जीवन की शुरुआत का उत्सव मनाने हेतु आपका हार्दिक स्वागत करते हैं।',
      },
      hometown: { en: 'Udaipur, Rajasthan', hi: 'उदयपुर, राजस्थान' },
    },
    groom: {
      firstName: { en: 'Rohan', hi: 'रोहन' },
      fullName: { en: 'Rohan Malhotra', hi: 'रोहन मल्होत्रा' },
      initials: 'R',
      parents: {
        en: 'Son of Smt. Meenakshi & Shri Vikramaditya Malhotra',
        hi: 'श्रीमती मीनाक्षी एवं श्री विक्रमादित्य मल्होत्रा के सुपुत्र',
      },
      grandparents: {
        en: 'Grandson of Smt. Asha & Shri Devendra Malhotra',
        hi: 'श्रीमती आशा एवं श्री देवेंद्र मल्होत्रा के पौत्र',
      },
      familyBlessing: {
        en: 'With immense gratitude and joy, the Malhotra family from New Delhi invites you to shower your blessings upon Rohan & Ananya as two hearts unite.',
        hi: 'नई दिल्ली के मल्होत्रा परिवार की ओर से अपार हर्ष और कृतज्ञता के साथ, हम रोहन और अनन्या को अपना स्नेह व आशीर्वाद देने के लिए आपको सादर आमंत्रित करते हैं।',
      },
      hometown: { en: 'New Delhi', hi: 'नई दिल्ली' },
    },
    monogram: 'A & R',
    hashtag: '#AnanyaWedsRohan',
    tagline: {
      en: 'Two souls, one timeless promise under the Pink City stars.',
      hi: 'दो आत्माएँ, गुलाबी नगरी के तारों तले एक अनंत वचन।',
    },
  },
  weddingDate: {
    isoDateTime: '2027-02-14T20:00:00+05:30',
    display: {
      en: '14 February 2027',
      hi: '14 फ़रवरी 2027',
    },
    city: {
      en: 'Jaipur, Rajasthan',
      hi: 'जयपुर, राजस्थान',
    },
  },
  venue: {
    name: {
      en: 'Rambagh Heritage Palace & Gardens',
      hi: 'रामबाग हेरिटेज पैलेस एंड गार्डन्स',
    },
    address: {
      en: 'Bhawani Singh Road, Rambagh Circle, Jaipur, Rajasthan 302005',
      hi: 'भवानी सिंह रोड, रामबाग सर्कल, जयपुर, राजस्थान 302005',
    },
    lat: 26.8982,
    lng: 75.8081,
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=26.8982,75.8081',
    parkingInfo: {
      en: 'Complimentary royal valet parking is available at Gate 2 (Palace East Porch) for all ceremonies.',
      hi: 'सभी समारोहों के लिए गेट 2 (पैलेस ईस्ट पोर्च) पर निःशुल्क वैलेट पार्किंग उपलब्ध है।',
    },
    travelTips: {
      en: 'February evenings in Jaipur are pleasantly crisp (12°C–24°C). Carry a light pashmina shawl for open-air Pheras and Reception lawns.',
      hi: 'जयपुर में फ़रवरी की शामें सुहावनी और हल्की ठंडी (12°C–24°C) होती हैं। खुले लॉन में फेरों व रिसेप्शन के लिए हल्का शॉल साथ रखें।',
    },
  },
  events: [
    {
      id: 'haldi',
      title: { en: 'Haldi & Chooda', hi: 'हल्दी एवं चूड़ा' },
      subtitle: { en: 'Sunlit Blessings & Marigold Shower', hi: 'सुनहरी धूप, हल्दी और गेंदे की वर्षा' },
      dateISO: '2027-02-12',
      startTime: '10:30',
      endTime: '13:30',
      displayDate: { en: 'Friday, 12 Feb 2027', hi: 'शुक्रवार, 12 फ़रवरी 2027' },
      displayTime: { en: '10:30 AM – 1:30 PM', hi: 'प्रातः 10:30 – दोपहर 1:30' },
      venueName: { en: 'Surya Courtyard Lawns', hi: 'सूर्य कोर्टयार्ड लॉन' },
      venueAddress: { en: 'Rambagh Heritage Palace, Jaipur', hi: 'रामबाग हेरिटेज पैलेस, जयपुर' },
      dressCode: {
        en: 'Shades of Marigold, Mustard & Ivory Cotton',
        hi: 'पीला, गेंदा व आइवरी पारंपरिक परिधान',
      },
      palette: ['#F5B700', '#FCE38A', '#FFFDF7'],
      image: '/images/event-haldi.jpg',
      description: {
        en: 'A joyful morning of sacred turmeric, floral showers, folk dhol melodies, and traditional Rajasthani brunch.',
        hi: 'पवित्र हल्दी, पुष्प वर्षा, लोक ढोल की थाप और पारंपरिक राजस्थानी ब्रंच के साथ एक मंगलमय प्रातः।',
      },
      lat: 26.8982,
      lng: 75.8081,
    },
    {
      id: 'mehendi',
      title: { en: 'Mehendi Carnival', hi: 'मेहंदी कार्निवल' },
      subtitle: { en: 'Henna, High Tea & Folk Beats', hi: 'मेहंदी, हाई-टी और लोक संगीत' },
      dateISO: '2027-02-12',
      startTime: '16:00',
      endTime: '19:30',
      displayDate: { en: 'Friday, 12 Feb 2027', hi: 'शुक्रवार, 12 फ़रवरी 2027' },
      displayTime: { en: '4:00 PM – 7:30 PM', hi: 'सायं 4:00 – 7:30 बजे' },
      venueName: { en: 'Mughal Verandah & Poolside', hi: 'मुगल बरामदा एवं पूलसाइड' },
      venueAddress: { en: 'Rambagh Heritage Palace, Jaipur', hi: 'रामबाग हेरिटेज पैलेस, जयपुर' },
      dressCode: {
        en: 'Emerald Green, Pistachio & Floral Prints',
        hi: 'हरा, पिस्ता व फ्लोरल इंडो-वेस्टर्न',
      },
      palette: ['#1E6B52', '#7FB685', '#D4AF37'],
      image: '/images/event-mehendi.jpg',
      description: {
        en: 'Intricate bridal henna artistry, live lac-bangle makers, rose-petal jhoolas, and acoustic Sufi melodies.',
        hi: 'कलात्मक मेहंदी, लाख की चूड़ियों के कारीगर, फूलों का झूला और सूफ़ी संगीत की मधुर शाम।',
      },
      lat: 26.8982,
      lng: 75.8081,
    },
    {
      id: 'sangeet',
      title: { en: 'Royal Sangeet', hi: 'शाही संगीत संध्या' },
      subtitle: { en: 'Dance, Music & Starlight Gala', hi: 'नृत्य, संगीत और तारों भरी महफ़िल' },
      dateISO: '2027-02-13',
      startTime: '19:30',
      endTime: '23:55',
      displayDate: { en: 'Saturday, 13 Feb 2027', hi: 'शनिवार, 13 फ़रवरी 2027' },
      displayTime: { en: '7:30 PM Onwards', hi: 'रात्रि 7:30 बजे से' },
      venueName: { en: 'The Darbar Ballroom', hi: 'द दरबार बॉलरूम' },
      venueAddress: { en: 'Rambagh Heritage Palace, Jaipur', hi: 'रामबाग हेरिटेज पैलेस, जयपुर' },
      dressCode: {
        en: 'Royal Jewel Tones, Shimmer & Cocktail Glamour',
        hi: 'रॉयल ज्वेल टोन्स, शिमर व कॉकटेल परिधान',
      },
      palette: ['#5B1422', '#1B2A4A', '#D4AF37'],
      image: '/images/event-sangeet.jpg',
      description: {
        en: 'An unforgettable evening of family choreography, live percussionists, signature mocktails, and dancing into midnight.',
        hi: 'परिवार के नृत्य प्रदर्शन, लाइव संगीत, और मध्यरात्रि तक झूमने-नाचने की एक अविस्मरणीय संध्या।',
      },
      lat: 26.8982,
      lng: 75.8081,
    },
    {
      id: 'wedding',
      title: { en: 'Baraat & Pheras', hi: 'बारात एवं शुभ विवाह' },
      subtitle: { en: 'The Sacred Seven Vows', hi: 'सात फेरों का पावन बंधन' },
      dateISO: '2027-02-14',
      startTime: '18:00',
      endTime: '23:00',
      displayDate: { en: 'Sunday, 14 Feb 2027', hi: 'रविवार, 14 फ़रवरी 2027' },
      displayTime: { en: 'Baraat 6:00 PM · Pheras 8:00 PM', hi: 'बारात सायं 6:00 · फेरे रात्रि 8:00' },
      venueName: { en: 'Royal Mandap Gardens', hi: 'रॉयल मंडप गार्डन्स' },
      venueAddress: { en: 'Rambagh Heritage Palace, Jaipur', hi: 'रामबाग हेरिटेज पैलेस, जयपुर' },
      dressCode: {
        en: 'Traditional Indian Heritage (Crimson, Gold & Ivory)',
        hi: 'पारंपरिक भारतीय परिधान (सिंदूरी, सुनहरा व आइवरी)',
      },
      palette: ['#800020', '#D4AF37', '#FBF6EE'],
      image: '/images/event-wedding.jpg',
      description: {
        en: 'Vintage Baraat procession at dusk, Varmala beneath cascading roses, and sacred Vedic Pheras around the Agni.',
        hi: 'गोधूलि बेला में शाही बारात का स्वागत, पुष्प वर्षा में वरमाला और पावन अग्नि के समक्ष वैदिक फेरे।',
      },
      lat: 26.8982,
      lng: 75.8081,
    },
    {
      id: 'reception',
      title: { en: 'Grand Reception', hi: 'भव्य स्वागत समारोह' },
      subtitle: { en: 'Toast to Forever', hi: 'नवदंपति के साथ प्रीतिभोज' },
      dateISO: '2027-02-15',
      startTime: '19:30',
      endTime: '23:30',
      displayDate: { en: 'Monday, 15 Feb 2027', hi: 'सोमवार, 15 फ़रवरी 2027' },
      displayTime: { en: '7:30 PM – 11:30 PM', hi: 'रात्रि 7:30 – 11:30 बजे' },
      venueName: { en: 'The Crystal Pavilion', hi: 'द क्रिस्टल पवेलियन' },
      venueAddress: { en: 'Rambagh Heritage Palace, Jaipur', hi: 'रामबाग हेरिटेज पैलेस, जयपुर' },
      dressCode: {
        en: 'Black Tie, Bandhgala & Evening Sarees',
        hi: 'बंदगला, ब्लैक टाई व एलिगेंट साड़ी/गाउन',
      },
      palette: ['#2A1810', '#800020', '#E3C365'],
      image: '/images/event-reception.jpg',
      description: {
        en: 'Candlelit royal banquet, live sitar-jazz fusion quartet, and warm toasts celebrating the newlyweds.',
        hi: 'दीपों से सजा शाही भोज, सितार-जैज़ संगीत और नवदंपति को शुभकामनाओं भरी एक सौम्य संध्या।',
      },
      lat: 26.8982,
      lng: 75.8081,
    },
  ] as WeddingEvent[],
  story: [
    {
      id: 'first-meet',
      date: { en: 'October 2023', hi: 'अक्टूबर 2023' },
      title: { en: 'A Monsoon Coffee in Jaipur', hi: 'जयपुर में एक मानसूनी कॉफ़ी' },
      description: {
        en: 'What began as a chance conversation over filter coffee and heritage architecture notes turned into a three-hour walk through the Pink City.',
        hi: 'फ़िल्टर कॉफ़ी और विरासत वास्तुकला पर एक संयोगवश हुई बातचीत गुलाबी नगरी की तीन घंटे की सैर में बदल गई।',
      },
      image: '/images/story-1.jpg',
    },
    {
      id: 'first-trip',
      date: { en: 'March 2024', hi: 'मार्च 2024' },
      title: { en: 'Two Cities, One Heartbeat', hi: 'दो शहर, एक धड़कन' },
      description: {
        en: 'Weekend flights between Delhi and Udaipur, shared playlists, and discovering that home wasn’t a pin on a map—it was each other.',
        hi: 'दिल्ली और उदयपुर के बीच सप्ताहांत की यात्राएँ और यह एहसास कि घर कोई शहर नहीं, बल्कि एक-दूसरे का साथ है।',
      },
      image: '/images/gallery-3.jpg',
    },
    {
      id: 'proposal',
      date: { en: 'November 2025', hi: 'नवंबर 2025' },
      title: { en: 'Sunset Proposal by the Lake', hi: 'झील किनारे सूर्यास्त का वचन' },
      description: {
        en: 'Under glowing palace lanterns overlooking Lake Pichola, Rohan went down on one knee—and Ananya said yes before he even finished asking.',
        hi: 'पिछोला झील के किनारे जगमगाते दीपों के बीच रोहन ने अपने घुटनों पर बैठकर हाथ माँगा—और अनन्या की मुस्कान ने सब कह दिया।',
      },
      image: '/images/story-2.jpg',
    },
    {
      id: 'forever',
      date: { en: 'February 2027', hi: 'फ़रवरी 2027' },
      title: { en: 'Seven Vows & Forever', hi: 'सात फेरे और अनंत साथ' },
      description: {
        en: 'Now we return to the city where our story first sparked, surrounded by the family and friends who shaped our lives.',
        hi: 'अब हम उसी शहर लौट रहे हैं जहाँ हमारी कहानी शुरू हुई थी—अपने परिवार और प्रियजनों के आशीर्वाद के साथ।',
      },
      image: '/images/hero-couple.jpg',
    },
  ] as StoryMilestone[],
  gallery: [
    {
      id: 'g1',
      src: '/images/hero-couple.jpg',
      alt: { en: 'Ananya and Rohan in royal maroon and ivory palace attire', hi: 'शाही परिधान में अनन्या और रोहन' },
      caption: { en: 'Golden hour at the sandstone arches', hi: 'सुनहरी शाम और महल के झरोखे' },
      aspect: 'landscape' as const,
    },
    {
      id: 'g2',
      src: '/images/gallery-1.jpg',
      alt: { en: 'Bridal mehendi hands and gold kundan bangles', hi: 'दुल्हन के हाथों की मेहंदी और कुंदन कंगन' },
      caption: { en: 'Heirloom bangles & bridal mehendi', hi: 'सुहाग के कंगन और मेहंदी' },
      aspect: 'portrait' as const,
    },
    {
      id: 'g3',
      src: '/images/story-2.jpg',
      alt: { en: 'Romantic lakeside proposal at sunset', hi: 'झील किनारे सूर्यास्त का पल' },
      caption: { en: 'That golden evening in Udaipur', hi: 'उदयपुर की वह सुनहरी शाम' },
      aspect: 'landscape' as const,
    },
    {
      id: 'g4',
      src: '/images/gallery-2.jpg',
      alt: { en: 'Groom ivory safa turban with antique gold kalgi', hi: 'दूल्हे का शाही साफा और कलगी' },
      caption: { en: 'Royal groom details & pearl heirloom', hi: 'शाही साफा और मोतियों का हार' },
      aspect: 'portrait' as const,
    },
    {
      id: 'g5',
      src: '/images/event-wedding.jpg',
      alt: { en: 'Illuminated royal wedding mandap with roses and marigolds', hi: 'पुष्पों से सजा भव्य विवाह मंडप' },
      caption: { en: 'Where the sacred vows await', hi: 'पावन विवाह मंडप' },
      aspect: 'landscape' as const,
    },
    {
      id: 'g6',
      src: '/images/gallery-3.jpg',
      alt: { en: 'Floating diyas and rose petals in palace courtyard pool', hi: 'महल के कुंड में तैरते दीप और गुलाब की पंखुड़ियाँ' },
      caption: { en: 'Diyas & marigold reflections', hi: 'दीपों और पुष्पों की आभा' },
      aspect: 'landscape' as const,
    },
  ],
  stayAndTravel: {
    airport: {
      name: { en: 'Jaipur International Airport (JAI)', hi: 'जयपुर अंतर्राष्ट्रीय हवाई अड्डा (JAI)' },
      distance: { en: '20 mins (10.5 km) from Palace', hi: 'पैलेस से 20 मिनट (10.5 किमी)' },
    },
    railway: {
      name: { en: 'Jaipur Junction Railway Station (JP)', hi: 'जयपुर जंक्शन रेलवे स्टेशन (JP)' },
      distance: { en: '15 mins (5.8 km) from Palace', hi: 'पैलेस से 15 मिनट (5.8 किमी)' },
    },
    cabDesk: {
      coordinator: { en: 'Arjun Singh (Hospitality & Chauffeur Desk)', hi: 'अर्जुन सिंह (यातायात एवं आतिथ्य प्रमुख)' },
      phone: '+91 98290 11223',
      whatsapp: '919829011223',
    },
    hotels: [
      {
        name: 'Rambagh Heritage Palace (Main Venue)',
        distance: { en: 'On-site Heritage Suites', hi: 'समारोह स्थल पर ही' },
        tier: { en: 'Royal Luxury', hi: 'रॉयल हेरिटेज' },
        notes: {
          en: 'Reserved wedding block available until 15 Jan 2027. Mention code ANRO27.',
          hi: '15 जनवरी 2027 तक विशेष विवाह ब्लॉक उपलब्ध। कोड: ANRO27।',
        },
        bookingCode: 'ANRO27',
        phone: '+91 141 238 5700',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=26.8982,75.8081',
      },
      {
        name: 'Taj Jai Mahal Palace',
        distance: { en: '12 mins (4.2 km) via Bhawani Singh Rd', hi: '12 मिनट (4.2 किमी)' },
        tier: { en: 'Heritage Boutique', hi: 'हेरिटेज बुटीक' },
        notes: {
          en: 'Shuttle transfers run every 30 minutes to the venue for all events.',
          hi: 'सभी कार्यक्रमों के लिए हर 30 मिनट में शटल सेवा उपलब्ध रहेगी।',
        },
        bookingCode: 'SHARMAMALHOTRA',
        phone: '+91 141 660 1111',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=26.9062,75.7850',
      },
      {
        name: 'The Lalit / Marriott Courtyard',
        distance: { en: '18 mins (7.5 km) near Jawahar Circle', hi: '18 मिनट (7.5 किमी)' },
        tier: { en: 'Modern Comfort', hi: 'आधुनिक आरामदायक' },
        notes: {
          en: 'Close to Jaipur Airport with comfortable family rooms and early check-in.',
          hi: 'हवाई अड्डे के निकट, पारिवारिक कमरों और अर्ली चेक-इन की सुविधा।',
        },
        phone: '+91 141 519 7777',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=26.8450,75.8045',
      },
    ] as HotelOption[],
  },
  shagun: {
    upiId: 'ananya.rohan.shagun@okicici',
    accountName: 'Ananya & Rohan Wedding Shagun',
    note: {
      en: 'Your presence and blessings are the greatest gift we could ever ask for. For loved ones wishing to send digital Shagun from afar, you may use the UPI QR below.',
      hi: 'आपकी उपस्थिति और आशीर्वाद ही हमारे लिए सबसे अमूल्य उपहार है। जो प्रियजन दूर से शगुन भेजना चाहते हैं, वे नीचे दिए गए UPI QR का उपयोग कर सकते हैं।',
    },
  },
  contacts: [
    {
      name: { en: 'Aarav Sharma (Bride’s Brother)', hi: 'आरव शर्मा (वधू पक्ष)' },
      role: { en: 'RSVP & Family Host', hi: 'परिवार एवं स्वागत समन्वयक' },
      phone: '+91 98110 45678',
      whatsapp: '919811045678',
    },
    {
      name: { en: 'Kabir Malhotra (Groom’s Brother)', hi: 'कबीर मल्होत्रा (वर पक्ष)' },
      role: { en: 'Baraat & Stay Coordination', hi: 'बारात एवं आवास व्यवस्था' },
      phone: '+91 98102 87654',
      whatsapp: '919810287654',
    },
  ],
  faqs: [
    {
      question: {
        en: 'How do I confirm or edit my RSVP?',
        hi: 'मैं अपनी उपस्थिति (RSVP) कैसे दर्ज या संशोधित करूँ?',
      },
      answer: {
        en: 'Open your personalized invite link (/invite/your-name) shared on WhatsApp and submit the RSVP form below. You can revisit the exact same link anytime before 25 January 2027 to update your headcount, events, or meal preference.',
        hi: 'व्हाट्सएप पर प्राप्त अपने व्यक्तिगत लिंक (/invite/your-name) को खोलें और नीचे दिया गया RSVP फॉर्म भरें। आप 25 जनवरी 2027 से पहले कभी भी उसी लिंक से अपनी जानकारी अपडेट कर सकते हैं।',
      },
    },
    {
      question: {
        en: 'Are Jain and pure vegetarian meals available?',
        hi: 'क्या जैन एवं शुद्ध शाकाहारी भोजन की व्यवस्था है?',
      },
      answer: {
        en: 'Yes! All ceremonies feature a dedicated pure vegetarian & Jain kitchen counter (prepared separately without onion/garlic). Please select your preference in the RSVP form.',
        hi: 'जी हाँ! सभी समारोहों में अलग से शुद्ध शाकाहारी और बिना लहसुन-प्याज़ वाले जैन भोजन का विशेष प्रबंध रहेगा। कृपया RSVP में अपना विकल्प चुनें।',
      },
    },
    {
      question: {
        en: 'Is airport pickup arranged for outstation guests?',
        hi: 'क्या बाहर से आने वाले अतिथियों के लिए एयरपोर्ट पिकअप की सुविधा है?',
      },
      answer: {
        en: 'Yes, our hospitality desk arranges complimentary airport and railway transfers. Please share your arrival details with Arjun Singh (+91 98290 11223) at least 48 hours prior.',
        hi: 'जी हाँ, हमारे आतिथ्य डेस्क द्वारा एयरपोर्ट व रेलवे स्टेशन से पिकअप की व्यवस्था की गई है। कृपया यात्रा से 48 घंटे पहले +91 98290 11223 पर विवरण साझा करें।',
      },
    },
    {
      question: {
        en: 'What is the dress code for the Wedding & Pheras?',
        hi: 'विवाह एवं फेरों के लिए ड्रेस कोड क्या है?',
      },
      answer: {
        en: 'Traditional Indian attire—Sarees, Lehengas, Anarkalis, Sherwanis, or Kurta-Jackets in rich festive tones. Since Pheras are outdoors in February, a warm shawl is recommended.',
        hi: 'पारंपरिक भारतीय परिधान—साड़ी, लहंगा, अनारकली, शेरवानी या कुर्ता-जैकेट। फ़रवरी में रात्रि फेरे खुले लॉन में होंगे, अतः शॉल साथ रखें।',
      },
    },
  ] as FaqItem[],
  seo: {
    title: 'Ananya & Rohan — Royal Wedding Invitation | 14 Feb 2027, Jaipur',
    description:
      'Join us in celebrating the wedding of Ananya Sharma & Rohan Malhotra at Rambagh Heritage Palace, Jaipur on 12–15 February 2027.',
    ogImage: '/images/og-preview.jpg',
  },
} as const;
