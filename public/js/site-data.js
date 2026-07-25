const HOPECONNECT_CATEGORIES = {
  education: {
    label: 'Education',
    folder: 'education',
    images: [21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32],
    title: 'Education that opens new possibilities',
    description: 'We help children and young people access safe learning spaces, mentors, digital tools, and the confidence to shape their own futures.',
    goal: 100000,
    raised: 67500,
    slug: 'education'
  },
  healthcare: {
    label: 'Medical',
    folder: 'health',
    images: [57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68],
    title: 'Care that reaches every community',
    description: 'Mobile clinics, health education, screenings, and essential treatment for families who face barriers to quality medical care.',
    goal: 80000,
    raised: 72500,
    slug: 'healthcare'
  },
  food: {
    label: 'Food Security',
    folder: 'food - Copy',
    images: [45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56],
    title: 'Nutritious food, stronger families',
    description: 'Food support programs provide reliable meals and practical nutrition assistance to families navigating food insecurity.',
    goal: 60000,
    raised: 45600,
    slug: 'food'
  },
  women: {
    label: 'Women Empowerment',
    folder: 'women',
    images: [69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80],
    title: 'Opportunity, dignity, and independence',
    description: 'Skills training, safe spaces, and livelihood support help women build income, confidence, and stronger futures for their families.',
    goal: 120000,
    raised: 89500,
    slug: 'women'
  },
  environment: {
    label: 'Environment',
    folder: 'environment',
    images: [33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44],
    title: 'A healthier planet starts locally',
    description: 'Community-led conservation, clean-up, and sustainability projects protect natural spaces while creating lasting local ownership.',
    goal: 200000,
    raised: 145000,
    slug: 'environment'
  },
  children: {
    label: 'Children',
    folder: 'education',
    images: [21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32],
    title: 'A brighter start for every child',
    description: 'Children deserve safety, learning, care, and the freedom to imagine a future beyond the circumstances they were born into.',
    goal: 90000,
    raised: 73400,
    slug: 'children'
  },
  animals: {
    label: 'Animal Welfare',
    folder: 'animal',
    images: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    title: 'Compassion for every living being',
    description: 'Rescue, rehabilitation, medical care, and adoption support help vulnerable animals find safety and a second chance.',
    goal: 75000,
    raised: 58200,
    slug: 'animals'
  },
  disaster: {
    label: 'Disaster Relief',
    folder: 'disaster',
    images: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
    title: 'Fast, human support when it matters most',
    description: 'Emergency response provides essential supplies, temporary shelter, medical support, and recovery assistance after disasters.',
    goal: 500000,
    raised: 320000,
    slug: 'disaster'
  }
};

function hopeImage(category, index = 0) {
  const item = HOPECONNECT_CATEGORIES[category];
  if (!item) return '';
  const number = item.images[index % item.images.length];
  return `/images/${encodeURIComponent(item.folder)}/${number}.jpeg`;
}

function hopeCategoryFromValue(value = '') {
  const normalized = value.toLowerCase().replace(/[^a-z]/g, '');
  return Object.values(HOPECONNECT_CATEGORIES).find((item) => {
    return item.slug === value.toLowerCase() || item.label.toLowerCase().replace(/[^a-z]/g, '') === normalized;
  });
}
