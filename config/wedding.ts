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
      en: 'Two souls, one timeless promise surrounded by family blessings.',
      hi: 'दो आत्माएँ, परिवार के स्नेह व आशीर्वाद के बीच एक अनंत वचन।',
    },
  },
  weddingDate: {
    isoDateTime: '2027-02-14T20:00:00+05:30',
    display: {
      en: '14 February 2027',
      hi: '14 फ़रवरी 2027',
    },
    city: {
      en: 'Jamua (Giridih) & Hazaribag, Jharkhand',
      hi: 'जमुआ (गिरिडीह) एवं हज़ारीबाग, झारखंड',
    },
  },
  venue: {
    name: {
      en: 'AK International, Hazaribag (Baraat & Wedding)',
      hi: 'ए.के. इंटरनेशनल, हज़ारीबाग (बारात एवं शुभ विवाह)',
    },
    address: {
      en: 'AK International Hotel & Banquet, Hazaribag, Jharkhand 825301 · Pre-wedding & Reception at Home Residence, Jamua, Giridih',
      hi: 'ए.के. इंटरनेशनल होटल एंड बैंक्वेट, हज़ारीबाग, झारखंड 825301 · हल्दी, मेहंदी, संगीत व रिसेप्शन: निज निवास, जमुआ, गिरिडीह',
    },
    lat: 23.9925,
    lng: 85.3637,
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=AK+International+Hazaribag+Jharkhand',
    parkingInfo: {
      en: 'Dedicated parking is available at AK International, Hazaribag for Baraat & Pheras, and at our Home Courtyard in Jamua, Giridih for Haldi, Mehendi, Sangeet & Reception.',
      hi: 'बारात एवं विवाह हेतु ए.के. इंटरनेशनल, हज़ारीबाग तथा हल्दी, मेहंदी, संगीत व रिसेप्शन हेतु निज निवास, जमुआ, गिरिडीह में पार्किंग की समुचित व्यवस्था उपलब्ध है।',
    },
    travelTips: {
      en: 'February evenings in Hazaribag and Giridih are pleasantly cool (11°C–24°C). Carry a light shawl for evening Baraat, Pheras, and Reception celebrations.',
      hi: 'फ़रवरी में हज़ारीबाग और गिरिडीह की शामें सुहावनी व हल्की ठंडी (11°C–24°C) होती हैं। बारात, फेरे व रिसेप्शन के लिए हल्का शॉल साथ रखें।',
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
      venueName: { en: 'Home Residence', hi: 'निज निवास (होम एड्रेस)' },
      venueAddress: { en: 'Jamua, Giridih, Jharkhand', hi: 'जमुआ, गिरिडीह, झारखंड' },
      dressCode: {
        en: 'Shades of Marigold, Mustard & Ivory Cotton',
        hi: 'पीला, गेंदा व आइवरी पारंपरिक परिधान',
      },
      palette: ['#F5B700', '#FCE38A', '#FFFDF7'],
      image: '/images/event-haldi.jpg',
      description: {
        en: 'A joyful morning of sacred turmeric, floral showers, folk dhol melodies, and traditional festive lunch at our home courtyard in Jamua, Giridih.',
        hi: 'जमुआ, गिरिडीह स्थित हमारे निज निवास पर पवित्र हल्दी, पुष्प वर्षा, ढोल की थाप और पारंपरिक प्रीतिभोज के साथ एक मंगलमय प्रातः।',
      },
      lat: 24.3712,
      lng: 86.1436,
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
      venueName: { en: 'Home Residence', hi: 'निज निवास (होम एड्रेस)' },
      venueAddress: { en: 'Jamua, Giridih, Jharkhand', hi: 'जमुआ, गिरिडीह, झारखंड' },
      dressCode: {
        en: 'Emerald Green, Pistachio & Floral Prints',
        hi: 'हरा, पिस्ता व फ्लोरल इंडो-वेस्टर्न',
      },
      palette: ['#1E6B52', '#7FB685', '#D4AF37'],
      image: '/images/event-mehendi.jpg',
      description: {
        en: 'Intricate bridal henna artistry, floral jhoolas, high tea, and joyful folk melodies celebrated at our Jamua, Giridih home.',
        hi: 'जमुआ, गिरिडीह स्थित निज निवास पर कलात्मक मेहंदी, फूलों का झूला, हाई-टी और मधुर लोक संगीत की शाम।',
      },
      lat: 24.3712,
      lng: 86.1436,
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
      venueName: { en: 'Home Residence', hi: 'निज निवास (होम एड्रेस)' },
      venueAddress: { en: 'Jamua, Giridih, Jharkhand', hi: 'जमुआ, गिरिडीह, झारखंड' },
      dressCode: {
        en: 'Royal Jewel Tones, Shimmer & Cocktail Glamour',
        hi: 'रॉयल ज्वेल टोन्स, शिमर व कॉकटेल परिधान',
      },
      palette: ['#5B1422', '#1B2A4A', '#D4AF37'],
      image: '/images/event-sangeet.jpg',
      description: {
        en: 'An unforgettable evening of family choreography, live music, and dancing into midnight at our Jamua, Giridih home.',
        hi: 'जमुआ, गिरिडीह स्थित निज निवास पर परिवार के नृत्य प्रदर्शन, संगीत और मध्यरात्रि तक उत्सव की एक अविस्मरणीय संध्या।',
      },
      lat: 24.3712,
      lng: 86.1436,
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
      venueName: { en: 'AK International', hi: 'ए.के. इंटरनेशनल' },
      venueAddress: { en: 'Hazaribag, Jharkhand', hi: 'हज़ारीबाग, झारखंड' },
      dressCode: {
        en: 'Traditional Indian Heritage (Crimson, Gold & Ivory)',
        hi: 'पारंपरिक भारतीय परिधान (सिंदूरी, सुनहरा व आइवरी)',
      },
      palette: ['#800020', '#D4AF37', '#FBF6EE'],
      image: '/images/event-wedding.jpg',
      description: {
        en: 'Grand Baraat welcome at AK International, Hazaribag, Varmala beneath cascading roses, and sacred Vedic Pheras around the Agni.',
        hi: 'ए.के. इंटरनेशनल, हज़ारीबाग में शाही बारात का स्वागत, पुष्प वर्षा में वरमाला और पावन अग्नि के समक्ष वैदिक फेरे।',
      },
      lat: 23.9925,
      lng: 85.3637,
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
      venueName: { en: 'Home Town Residence', hi: 'गृह नगर निज निवास (होम टाउन)' },
      venueAddress: { en: 'Jamua, Giridih, Jharkhand', hi: 'जमुआ, गिरिडीह, झारखंड' },
      dressCode: {
        en: 'Black Tie, Bandhgala & Evening Sarees',
        hi: 'बंदगला, ब्लैक टाई व एलिगेंट साड़ी/गाउन',
      },
      palette: ['#2A1810', '#800020', '#E3C365'],
      image: '/images/event-reception.jpg',
      description: {
        en: 'Candlelit celebratory dinner and warm blessings welcoming the newlyweds home in Jamua, Giridih.',
        hi: 'जमुआ, गिरिडीह गृह नगर में दीपों से सजा प्रीतिभोज और नवदंपति को शुभकामनाओं भरी एक सौम्य संध्या।',
      },
      lat: 24.3712,
      lng: 86.1436,
    },
  ] as WeddingEvent[],
  story: [
    {
      id: 'first-meet',
      date: { en: 'October 2023', hi: 'अक्टूबर 2023' },
      title: { en: 'A Monsoon Coffee Together', hi: 'मानसून की एक यादगार कॉफ़ी' },
      description: {
        en: 'What began as a chance conversation over filter coffee turned into hours of effortless laughter and shared dreams.',
        hi: 'फ़िल्टर कॉफ़ी पर एक संयोगवश हुई बातचीत घंटों की मुस्कान और साझा सपनों में बदल गई।',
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
        en: 'Now we celebrate across Jamua, Giridih and Hazaribag, surrounded by the family and friends who shaped our lives.',
        hi: 'अब हम जमुआ, गिरिडीह और हज़ारीबाग में अपने परिवार व प्रियजनों के आशीर्वाद के साथ यह पावन उत्सव मना रहे हैं।',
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
      name: { en: 'Birsa Munda Airport, Ranchi (IXR) / Deoghar (DGH)', hi: 'बिरसा मुंडा हवाई अड्डा, राँची (IXR) / देवघर (DGH)' },
      distance: { en: '~2 hrs (95 km) to Hazaribag & Jamua', hi: 'हज़ारीबाग व जमुआ से लगभग 2 घंटे (95 किमी)' },
    },
    railway: {
      name: { en: 'Koderma Jn (KQR) · Hazaribag Town (HZD) · Giridih (GRD)', hi: 'कोडरमा जंक्शन (KQR) · हज़ारीबाग टाउन · गिरिडीह' },
      distance: { en: '35–55 mins drive to Home & Wedding Venue', hi: 'समारोह स्थलों से 35–55 मिनट की दूरी' },
    },
    cabDesk: {
      coordinator: { en: 'Arjun Singh (Hospitality & Chauffeur Desk)', hi: 'अर्जुन सिंह (यातायात एवं आतिथ्य प्रमुख)' },
      phone: '+91 98290 11223',
      whatsapp: '919829011223',
    },
    hotels: [
      {
        name: 'AK International, Hazaribag (Baraat & Wedding Venue)',
        distance: { en: 'Main Baraat & Pheras Venue', hi: 'मुख्य बारात एवं विवाह स्थल' },
        tier: { en: 'Wedding Venue', hi: 'मुख्य विवाह स्थल' },
        notes: {
          en: 'Reserved wedding rooms available until 15 Jan 2027. Mention code ANRO27.',
          hi: '15 जनवरी 2027 तक विशेष विवाह कमरे उपलब्ध। कोड: ANRO27।',
        },
        bookingCode: 'ANRO27',
        phone: '+91 6546 225 700',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=AK+International+Hazaribag+Jharkhand',
      },
      {
        name: 'Jamua Family Hospitality Suites (Giridih)',
        distance: { en: '5 mins from Home Residence, Jamua', hi: 'निज निवास, जमुआ से 5 मिनट' },
        tier: { en: 'Family Stay', hi: 'पारिवारिक आवास' },
        notes: {
          en: 'Coordinated family stays & shuttle transfers for Haldi, Mehendi, Sangeet & Reception.',
          hi: 'हल्दी, मेहंदी, संगीत व रिसेप्शन के लिए स्थानीय आवास एवं वाहन सुविधा उपलब्ध।',
        },
        bookingCode: 'JAMUA27',
        phone: '+91 98110 45678',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=24.3712,86.1436',
      },
      {
        name: 'Hotel Canary Inn / Hazaribag Residency',
        distance: { en: '10 mins from AK International, Hazaribag', hi: 'ए.के. इंटरनेशनल से 10 मिनट' },
        tier: { en: 'Modern Comfort', hi: 'आधुनिक आरामदायक' },
        notes: {
          en: 'Comfortable family rooms near NH-33 & Hazaribag Lake with early check-in.',
          hi: 'NH-33 एवं हज़ारीबाग झील के निकट आरामदायक पारिवारिक कमरे और अर्ली चेक-इन।',
        },
        phone: '+91 6546 264 555',
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=23.9925,85.3637',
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
    title: 'Ananya & Rohan — Royal Wedding Invitation | 14 Feb 2027, Jamua (Giridih) & Hazaribag',
    description:
      'Join us in celebrating the wedding of Ananya Sharma & Rohan Malhotra across Jamua, Giridih and AK International, Hazaribag on 12–15 February 2027.',
    ogImage: '/images/og-preview.jpg',
  },
} as const;
