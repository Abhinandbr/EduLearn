/* EduLearn Structured Data */
window.EduLearn = window.EduLearn || {};

window.EduLearn.data = {
  heroSlides: [
    {
      id: 'slide-1',
      title: 'Featured Course 1',
      image: 'assets/images/hero/slide-1.webp',
      alt: 'Hero slide 1',
      fallbackColor: '#ff6b6b',
      targetRoute: 'batch/ldc-2027'
    },
    {
      id: 'slide-2',
      title: 'Featured Course 2',
      image: 'assets/images/hero/slide-2.webp',
      alt: 'Hero slide 2',
      fallbackColor: '#4d96ff',
      targetRoute: 'batch/company-board-lgs'
    },
    {
      id: 'slide-3',
      title: 'Featured Course 3',
      image: 'assets/images/hero/slide-3.webp',
      alt: 'Hero slide 3',
      fallbackColor: '#6bcb77',
      targetRoute: 'batches'
    },
    {
      id: 'slide-4',
      title: 'Featured Course 4',
      image: 'assets/images/hero/slide-4.webp',
      alt: 'Hero slide 4',
      fallbackColor: '#845ec2',
      targetRoute: 'batches'
    },
    {
      id: 'slide-5',
      title: 'Featured Course 5',
      image: 'assets/images/hero/slide-5.webp',
      alt: 'Hero slide 5',
      fallbackColor: '#ff9671',
      targetRoute: 'batches'
    }
  ],

  studyZone: [
    {
      id: 'batches',
      label: 'My Batches',
      icon: 'assets/images/study-zone/batches.webp',
      route: 'batches'
    },
    {
      id: 'history',
      label: 'My History',
      icon: 'assets/images/study-zone/history.webp',
      route: 'history'
    },
    {
      id: 'doubts',
      label: 'My Doubts',
      icon: 'assets/images/study-zone/doubts.webp',
      route: 'doubts'
    },
    {
      id: 'downloads',
      label: 'My Downloads',
      icon: 'assets/images/study-zone/downloads.webp',
      route: 'downloads'
    }
  ],

  recommendedBatches: [
    {
      slug: 'company-board-lgs',
      title: 'COMPANY BOARD LGS FAST TRACK BATCH',
      targetLabel: 'Target',
      language: 'മലയാളം',
      examType: 'Exam Target',
      status: 'Ongoing',
      startedText: 'Started on 18th Nov ’26',
      currentPrice: '₹799',
      oldPrice: '₹1599',
      discount: '50% OFF',
      banner: 'assets/images/batches/company-board-lgs.webp',
      bannerAlt: 'Company Board LGS Fast Track Batch banner',
      summary: 'Focused Malayalam-medium fast-track preparation designed for Kerala PSC Company Board LGS aspirants.',
      highlights: [
        'Complete syllabus coverage in Malayalam (മലയാളം)',
        'Topic-wise revision classes & structured study notes',
        'Previous-year PSC question discussions & exam strategy'
      ]
    },
    {
      slug: 'ldc-2027',
      title: 'LDC 2027',
      targetLabel: 'Target',
      language: 'മലയാളം',
      examType: 'Exam Target',
      status: 'Ongoing',
      startedText: 'Started on Dec 12, 2026',
      currentPrice: '₹1999',
      oldPrice: '₹4000',
      discount: '50% OFF',
      banner: 'assets/images/batches/ldc-2027-banner.webp',
      bannerAlt: 'LDC and LP/UP batch banner',
      summary: 'Comprehensive Malayalam-medium foundation and practice batch for Kerala PSC LDC 2027.',
      highlights: [
        'Full LDC 2027 syllabus classes in Malayalam (മലയാളം)',
        'SCERT textbook foundation & current affairs coverage',
        'Regular practice tests and revision PDFs'
      ]
    }
  ],

  myBatches: [
    {
      slug: 'ldc-2027',
      title: 'LDC 2027',
      subtitle: 'Kerala PSC Lower Division Clerk',
      active: true,
      thumb: 'assets/images/batches/ldc-2027-thumb.webp',
      alt: 'LDC 2027 course',
      previewImage: 'assets/images/placeholders/ldc-preview.webp',
      previewAlt: 'LDC 2027 course preview'
    },
    {
      slug: 'various-lgs',
      title: 'Various LGS',
      subtitle: 'Kerala PSC Last Grade Servants',
      active: false,
      thumb: 'assets/images/batches/various-lgs-thumb.webp',
      alt: 'Various LGS course'
    },
    {
      slug: 'cpo',
      title: 'CPO',
      subtitle: 'Kerala PSC Civil Police Officer',
      active: false,
      thumb: 'assets/images/batches/cpo-thumb.webp',
      alt: 'CPO course'
    },
    {
      slug: 'civil-excise-officer',
      title: 'Civil Excise Officer',
      subtitle: 'Kerala Excise Department Exam',
      active: false,
      thumb: 'assets/images/batches/civil-excise-thumb.webp',
      alt: 'Civil Excise Officer course'
    },
    {
      slug: 'vfa',
      title: 'VFA',
      subtitle: 'Village Field Assistant Exam',
      active: false,
      thumb: 'assets/images/batches/vfa-thumb.webp',
      alt: 'VFA course'
    }
  ],

  studentProfile: {
    name: 'Student Name',
    details: [
      { label: 'Student ID:', value: '—' },
      { label: 'Age:', value: '—' },
      { label: 'Course:', value: '—' },
      { label: 'Duration:', value: '—' },
      { label: 'Batch:', value: '—' }
    ]
  }
};
