export type LocalizedText = {
  ka: string;
  en: string;
};

export type Branch = {
  slug: string;
  area: LocalizedText;
  address: LocalizedText;
  description: LocalizedText;
  hours: LocalizedText;
  mapsUrl: string;
  image: string;
  staff: StaffMember[];
};

export type StaffMember = {
  name: LocalizedText;
  role: LocalizedText;
  experience: LocalizedText;
  bio: LocalizedText;
  services: LocalizedText[];
};

export type Service = {
  name: LocalizedText;
  description: LocalizedText;
  status: 'active' | 'coming';
  price: string;
};

export type ServiceCategory = {
  id: string;
  title: LocalizedText;
  services: Service[];
};

export type WorkAlbum = {
  id: string;
  title: LocalizedText;
  count: number;
  imagePosition: string;
};

export const contact = {
  phoneDisplay: '032 2 19 26 46',
  phoneHref: 'tel:+995322192646',
  email: 'carrierdms@gmail.com',
  facebook: 'https://www.facebook.com/DMSBeautyCenter/',
  instagram: 'https://www.instagram.com/dms_beauty_center/',
};

const placeholderStaff = (_branch: string): StaffMember[] => [
  {
    name: { ka: 'სპეციალისტის სახელი', en: 'Specialist name' },
    role: { ka: 'თმის სტილისტი', en: 'Hair stylist' },
    experience: { ka: '', en: '' },
    bio: { ka: '', en: '' },
    services: [
      { ka: 'შეჭრა', en: 'Haircut' },
      { ka: 'შეღებვა', en: 'Colour' },
    ],
  },
  {
    name: { ka: 'სპეციალისტის სახელი', en: 'Specialist name' },
    role: { ka: 'მანიკურის სპეციალისტი', en: 'Nail specialist' },
    experience: { ka: '', en: '' },
    bio: { ka: '', en: '' },
    services: [
      { ka: 'მანიკური', en: 'Manicure' },
      { ka: 'პედიკური', en: 'Pedicure' },
    ],
  },
  {
    name: { ka: 'სპეციალისტის სახელი', en: 'Specialist name' },
    role: { ka: 'კოსმეტოლოგი', en: 'Cosmetologist' },
    experience: { ka: '', en: '' },
    bio: { ka: '', en: '' },
    services: [
      { ka: 'სახის მოვლა', en: 'Facial care' },
      { ka: 'კონსულტაცია', en: 'Consultation' },
    ],
  },
];

export const branches: Branch[] = [
  {
    slug: 'mirian-mepe',
    area: { ka: 'დიდი დიღომი', en: 'Didi Digomi' },
    address: { ka: 'მირიან მეფის #84ა', en: '84A Mirian Mepe Street' },
    description: {
      ka: 'ფილიალის შესახებ მოკლე ინფორმაცია, მომსახურებები და სამუშაო გარემო.',
      en: 'A short introduction to this branch, its services and working environment.',
    },
    hours: { ka: 'ყოველდღე, 10:00–20:00', en: 'Daily, 10:00–20:00' },
    mapsUrl: 'https://yandex.com.ge/maps/org/151681965613/',
    image: '/images/storefront.png',
    staff: placeholderStaff('მირიან მეფის'),
  },
  {
    slug: 'parnavaz-mepe',
    area: { ka: 'დიდი დიღომი', en: 'Didi Digomi' },
    address: { ka: 'ფარნავაზ მეფის #1', en: '1 Parnavaz Mepe Avenue' },
    description: {
      ka: 'ფილიალის შესახებ მოკლე ინფორმაცია, მომსახურებები და სამუშაო გარემო.',
      en: 'A short introduction to this branch, its services and working environment.',
    },
    hours: { ka: 'ყოველდღე, 10:00–20:00', en: 'Daily, 10:00–20:00' },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=DMS+Beauty+Center+Parnavaz+Mepe+1+Goodwill+Tbilisi',
    image: '/images/storefront.png',
    staff: placeholderStaff('ფარნავაზ მეფის'),
  },
  {
    slug: 'nutsubidze',
    area: { ka: 'საბურთალო', en: 'Saburtalo' },
    address: { ka: 'ნუცუბიძის მე-4 პლატო, 38ა კორპ.', en: 'Nutsubidze 4th Plateau, Building 38A' },
    description: {
      ka: 'ფილიალის შესახებ მოკლე ინფორმაცია, მომსახურებები და სამუშაო გარემო.',
      en: 'A short introduction to this branch, its services and working environment.',
    },
    hours: { ka: 'ყოველდღე, 10:00–20:00', en: 'Daily, 10:00–20:00' },
    mapsUrl: 'https://yandex.com.ge/maps/org/dms/120948765898/',
    image: '/images/storefront.png',
    staff: placeholderStaff('ნუცუბიძის'),
  },
  {
    slug: 'khizanishvili',
    area: { ka: 'გლდანი', en: 'Gldani' },
    address: { ka: 'ხიზანიშვილის #21', en: '21 Khizanishvili Street' },
    description: {
      ka: 'ფილიალის შესახებ მოკლე ინფორმაცია, მომსახურებები და სამუშაო გარემო.',
      en: 'A short introduction to this branch, its services and working environment.',
    },
    hours: { ka: 'ყოველდღე, 10:00–20:00', en: 'Daily, 10:00–20:00' },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=DMS+Beauty+Center+Khizanishvili+21+Tbilisi',
    image: '/images/storefront.png',
    staff: placeholderStaff('ხიზანიშვილის'),
  },
];

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'hair',
    title: { ka: 'თმის მოვლა', en: 'Hair' },
    services: [
      {
        name: { ka: 'თმის შეჭრა და ვარცხნილობა', en: 'Haircut and styling' },
        description: { ka: 'ქალისა და მამაკაცის შეჭრა, ვარცხნილობა და კონსულტაცია.', en: 'Cuts, styling and consultation for women and men.' },
        status: 'active',
        price: '₾ 00',
      },
      {
        name: { ka: 'შეღებვა', en: 'Hair colour' },
        description: { ka: 'ტექნიკა და ფერი შეირჩევა კონსულტაციისას.', en: 'Technique and colour are selected during consultation.' },
        status: 'active',
        price: '₾ 00',
      },
    ],
  },
  {
    id: 'nails',
    title: { ka: 'მანიკური და პედიკური', en: 'Nails' },
    services: [
      {
        name: { ka: 'მანიკური', en: 'Manicure' },
        description: { ka: 'კლასიკური და გელ-ლაქის მომსახურება.', en: 'Classic and gel-polish manicure.' },
        status: 'active',
        price: '₾ 00',
      },
      {
        name: { ka: 'პედიკური', en: 'Pedicure' },
        description: { ka: 'მოვლა და დაფარვა არჩეული ტექნიკით.', en: 'Care and polish with your chosen technique.' },
        status: 'active',
        price: '₾ 00',
      },
    ],
  },
  {
    id: 'cosmetology',
    title: { ka: 'კოსმეტოლოგია', en: 'Cosmetology' },
    services: [
      {
        name: { ka: 'სახის მოვლის პროცედურები', en: 'Facial treatments' },
        description: { ka: 'პროცედურა შეირჩევა სპეციალისტთან კონსულტაციის შემდეგ.', en: 'Treatment is selected after a consultation with a specialist.' },
        status: 'active',
        price: '₾ 00',
      },
      {
        name: { ka: 'ახალი პროცედურა', en: 'New treatment' },
        description: { ka: 'დამატებითი ინფორმაცია მალე განთავსდება.', en: 'More information will be available soon.' },
        status: 'coming',
        price: '—',
      },
    ],
  },
  {
    id: 'body',
    title: { ka: 'ეპილაცია და სხეულის მოვლა', en: 'Epilation and body care' },
    services: [
      {
        name: { ka: 'ეპილაცია', en: 'Epilation' },
        description: { ka: 'დეტალებისა და ხელმისაწვდომი მეთოდებისთვის დაგვიკავშირდით.', en: 'Contact us for details and available methods.' },
        status: 'active',
        price: '₾ 00',
      },
      {
        name: { ka: 'მასაჟი', en: 'Massage' },
        description: { ka: 'მასაჟის სახეობები და ხანგრძლივობა დაზუსტდება ფილიალში.', en: 'Available massage types and duration can be confirmed with the branch.' },
        status: 'active',
        price: '₾ 00',
      },
    ],
  },
];

export const workAlbums: WorkAlbum[] = [
  { id: 'nails', title: { ka: 'შილაკი', en: 'Gel nails' }, count: 12, imagePosition: '28% center' },
  { id: 'makeup', title: { ka: 'ვიზაჟი', en: 'Makeup' }, count: 10, imagePosition: '62% center' },
  { id: 'hair', title: { ka: 'თმის შეღებვა', en: 'Hair colour' }, count: 14, imagePosition: 'center' },
  { id: 'piercing', title: { ka: 'პირსინგი', en: 'Piercing' }, count: 8, imagePosition: '78% center' },
  { id: 'cosmetology', title: { ka: 'კოსმეტოლოგია', en: 'Cosmetology' }, count: 9, imagePosition: '12% center' },
];
