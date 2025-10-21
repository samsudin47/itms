// Mock User Data - Melinda Utami Only
export const users = {
  'melinda.utami': {
    id: 1,
    username: 'melinda.utami',
    password: 'permata123',
    name: 'Melinda Rizki Utami',
    email: 'melinda.rizki@permata.com',
    position: 'Kepala Seksi Pengembangan Sistem dan Perencanaan SDM',
    department: 'SDMS',
    photo: 'https://ui-avatars.com/api/?name=Melinda+Utami&size=150&background=7c3aed&color=ffffff&bold=true&rounded=true',
    tenure: '4 months',
    level: 'Manager',
    directReports: 2,
    skills: ['Project Management', 'System Development', 'Team Leadership', 'Strategic Planning'],
    performance: 90, // Skala 1-100
    careerPath: [
      {
        role: 'Staff Programmer',
        department: 'IT',
        duration: '2020-2022',
        status: 'completed'
      },
      {
        role: 'Senior System Analyst',
        department: 'IT',
        duration: '2022-2024',
        status: 'completed'
      },
      {
        role: 'Kepala Seksi SDMS',
        department: 'SDMS',
        duration: '2024-current',
        status: 'current'
      },
      {
        role: 'Kepala Departemen SDMS',
        department: 'SDMS',
        duration: 'Future',
        status: 'planned'
      }
    ]
  }
};

// Subordinates/Team Members Data
export const subordinatesData = [
  {
    id: 1,
    name: 'Ahmad Fadli Santoso',
    position: 'Senior System Analyst',
    department: 'SDMS',
    email: 'ahmad.fadli@permata.com',
    phone: '+62 813-4567-8901',
    photo: 'https://ui-avatars.com/api/?name=Ahmad+Fadli&size=150&background=3b82f6&color=ffffff&bold=true&rounded=true',
    tenure: '2.5 years',
    joinDate: '2022-02-15',
    performance: 88, // Skala 1-100
    status: 'active',
    skills: ['Database Management', 'System Analysis', 'Data Modeling', 'SQL'],
    currentProjects: [
      'HRIS Modernization Phase 2',
      'Performance Analytics Dashboard'
    ],
    achievements: [
      'Successfully migrated legacy database to cloud infrastructure',
      'Improved system performance by 40%',
      'Led junior developer mentoring program'
    ]
  },
  {
    id: 2,
    name: 'Siti Nurhaliza Rahman',
    position: 'HR Business Partner',
    department: 'SDMS',
    email: 'siti.nurhaliza@permata.com',
    phone: '+62 814-5678-9012',
    photo: 'https://ui-avatars.com/api/?name=Siti+Nurhaliza&size=150&background=ec4899&color=ffffff&bold=true&rounded=true',
    tenure: '1.8 years',
    joinDate: '2023-01-10',
    performance: 85, // Skala 1-100
    status: 'active',
    skills: ['Talent Acquisition', 'Employee Relations', 'Training & Development', 'Performance Management'],
    currentProjects: [
      'Talent Development Program 2025',
      'Employee Engagement Survey Analysis'
    ],
    achievements: [
      'Improved employee satisfaction score by 15%',
      'Reduced time-to-hire by 30%',
      'Implemented new onboarding process'
    ]
  }
];

// Internal Talent Source - Karyawan 1 level di bawah dalam departemen SDMS
export const internalTalentSource = [
  {
    id: 3,
    name: 'Rizki Pratama Putra',
    position: 'Staff System Analyst',
    department: 'SDMS',
    level: 'Staff', // 1 level di bawah Kepala Seksi
    email: 'rizki.pratama@permata.com',
    phone: '+62 812-3456-7890',
    photo: 'https://ui-avatars.com/api/?name=Rizki+Pratama&size=150&background=10b981&color=ffffff&bold=true&rounded=true',
    tenure: '2.2 years',
    joinDate: '2022-08-15',
    performance: 82, // Skala 1-100
    status: 'active',
    potential: 'High',
    skills: ['System Analysis', 'Database Design', 'Requirements Gathering', 'Process Mapping'],
    currentProjects: [
      'HRIS Module Enhancement',
      'Employee Self-Service Portal'
    ],
    achievements: [
      'Completed certified System Analyst training',
      'Led cross-functional team for process automation',
      'Reduced manual processes by 25%'
    ],
    education: 'S1 Sistem Informasi',
    certifications: ['Certified System Analyst', 'ITIL Foundation'],
    readinessScore: 85,
    successorFor: ['Senior System Analyst', 'HR Business Partner']
  },
  {
    id: 4,
    name: 'Maya Sari Dewi',
    position: 'Staff HR Operations',
    department: 'SDMS',
    level: 'Staff',
    email: 'maya.sari@permata.com',
    phone: '+62 813-9876-5432',
    photo: 'https://ui-avatars.com/api/?name=Maya+Sari&size=150&background=f59e0b&color=ffffff&bold=true&rounded=true',
    tenure: '1.5 years',
    joinDate: '2023-03-20',
    performance: 78,
    status: 'active',
    potential: 'Medium-High',
    skills: ['HR Operations', 'Payroll Management', 'Employee Database', 'Compliance'],
    currentProjects: [
      'Payroll System Integration',
      'Employee Data Migration'
    ],
    achievements: [
      'Streamlined payroll processes',
      'Improved data accuracy by 20%',
      'Completed HR certification program'
    ],
    education: 'S1 Manajemen SDM',
    certifications: ['SHRM-CP', 'Payroll Certification'],
    readinessScore: 75,
    successorFor: ['HR Business Partner', 'Senior HR Operations']
  },
  {
    id: 5,
    name: 'Andi Firmansyah',
    position: 'Junior Software Developer',
    department: 'SDMS',
    level: 'Junior',
    email: 'andi.firmansyah@permata.com',
    phone: '+62 815-2468-1357',
    photo: 'https://ui-avatars.com/api/?name=Andi+Firmansyah&size=150&background=8b5cf6&color=ffffff&bold=true&rounded=true',
    tenure: '1.0 years',
    joinDate: '2024-01-15',
    performance: 80,
    status: 'active',
    potential: 'High',
    skills: ['React.js', 'Node.js', 'Database Management', 'API Development'],
    currentProjects: [
      'HRIS Frontend Development',
      'Mobile App Prototype'
    ],
    achievements: [
      'Developed responsive web interfaces',
      'Contributed to mobile app development',
      'Quick learner with strong technical skills'
    ],
    education: 'S1 Teknik Informatika',
    certifications: ['React Developer', 'Node.js Certified'],
    readinessScore: 70,
    successorFor: ['Senior System Analyst', 'System Analyst']
  },
  {
    id: 6,
    name: 'Putri Indira Sari',
    position: 'HR Assistant',
    department: 'SDMS',
    level: 'Assistant',
    email: 'putri.indira@permata.com',
    phone: '+62 814-7531-9642',
    photo: 'https://ui-avatars.com/api/?name=Putri+Indira&size=150&background=ef4444&color=ffffff&bold=true&rounded=true',
    tenure: '0.8 years',
    joinDate: '2024-04-10',
    performance: 76,
    status: 'active',
    potential: 'Medium',
    skills: ['Administrative Support', 'Document Management', 'Employee Relations', 'Training Coordination'],
    currentProjects: [
      'Employee Onboarding Process',
      'Training Documentation'
    ],
    achievements: [
      'Organized successful training programs',
      'Improved filing system efficiency',
      'Strong communication and organizational skills'
    ],
    education: 'S1 Psikologi',
    certifications: ['HR Administration', 'Training Coordinator'],
    readinessScore: 65,
    successorFor: ['Staff HR Operations', 'HR Business Partner']
  }
];

// Enhanced Organization Data with Full Corporate Structure
export const organizationData = {
  structure: {
    id: 'root',
    name: 'Direktur Utama',
    type: 'company',
    head: 'Dwina Septiani Wijaya',
    position: 'Direktur Utama',
    photo: 'https://ui-avatars.com/api/?name=Dwina+Septiani+Wijaya&size=150&background=1f2937&color=ffffff&bold=true&rounded=true',
    employeeCount: 2500,
    email: 'dirut@permata.com',
    phone: '+62 21-5000-0001',
    tenure: '6 years',
    description: 'Perusahaan multinasional terkemuka di Indonesia',
    children: [
      {
        id: 'dir-digital-business',
        name: 'Direktur Digital Business',
        type: 'director',
        head: 'Farah Fitria Rahmayanti',
        position: 'Direktur Digital Business',
        photo: 'https://ui-avatars.com/api/?name=Farah+Fitria+Rahmayanti&size=150&background=7c3aed&color=ffffff&bold=true&rounded=true',
        employeeCount: 600,
        email: 'farah.fitria@permata.com',
        phone: '+62 21-5000-0010',
        tenure: '4 years',
        children: [
          {
            id: 'sbu-digital-ca',
            name: 'Strategic Business Unit Digital and Certificate Authority',
            type: 'sbu',
            head: 'Dr. Ahmad Rifai, MT',
            position: 'Head of SBU Digital & CA',
            photo: 'https://ui-avatars.com/api/?name=Ahmad+Rifai&size=150&background=3b82f6&color=ffffff&bold=true&rounded=true',
            employeeCount: 200,
            children: []
          },
          {
            id: 'div-gov-planning',
            name: 'Government Digital Planning and Architecture Division',
            type: 'division',
            head: 'Ir. Sari Dewanti, MM',
            position: 'Division Head - Gov Digital Planning',
            photo: 'https://ui-avatars.com/api/?name=Sari+Dewanti&size=150&background=059669&color=ffffff&bold=true&rounded=true',
            employeeCount: 200,
            children: []
          },
          {
            id: 'div-gov-solution',
            name: 'Government Digital Solution and Service Division',
            type: 'division',
            head: 'Dr. Budi Hartono, ST',
            position: 'Division Head - Gov Digital Solution',
            photo: 'https://ui-avatars.com/api/?name=Budi+Hartono&size=150&background=dc2626&color=ffffff&bold=true&rounded=true',
            employeeCount: 200,
            children: []
          }
        ]
      },
      {
        id: 'dir-keuangan-risiko',
        name: 'Direktur Keuangan dan Manajemen Risiko',
        type: 'director',
        head: 'Fajar Rizki',
        position: 'Direktur Keuangan dan Manajemen Risiko',
        photo: 'https://ui-avatars.com/api/?name=Fajar+Rizki&size=150&background=059669&color=ffffff&bold=true&rounded=true',
        employeeCount: 400,
        email: 'fajar.rizki@permata.com',
        phone: '+62 21-5000-0020',
        tenure: '5 years',
        children: [
          {
            id: 'div-keuangan-strategis',
            name: 'Divisi Keuangan Strategis',
            type: 'division',
            head: 'CPA Rina Kusuma, MBA',
            position: 'Division Head - Strategic Finance',
            photo: 'https://ui-avatars.com/api/?name=Rina+Kusuma&size=150&background=0369a1&color=ffffff&bold=true&rounded=true',
            employeeCount: 150,
            children: []
          },
          {
            id: 'div-keuangan-operasional',
            name: 'Divisi Keuangan Operasional',
            type: 'division',
            head: 'Sri Mulyani, SE',
            position: 'Division Head - Operational Finance',
            photo: 'https://ui-avatars.com/api/?name=Sri+Mulyani&size=150&background=7c3aed&color=ffffff&bold=true&rounded=true',
            employeeCount: 120,
            children: []
          },
          {
            id: 'div-manajemen-risiko',
            name: 'Divisi Management Risiko',
            type: 'division',
            head: 'Dr. Hendro Wijaya, MM',
            position: 'Division Head - Risk Management',
            photo: 'https://ui-avatars.com/api/?name=Hendro+Wijaya&size=150&background=ea580c&color=ffffff&bold=true&rounded=true',
            employeeCount: 130,
            children: []
          }
        ]
      },
      {
        id: 'dir-currency-security',
        name: 'Direktur Currency and Security Solutions',
        type: 'director',
        head: 'Saiful Bahri',
        position: 'Direktur Currency and Security Solutions',
        photo: 'https://ui-avatars.com/api/?name=Saiful+Bahri&size=150&background=dc2626&color=ffffff&bold=true&rounded=true',
        employeeCount: 800,
        email: 'saiful.bahri@permata.com',
        phone: '+62 21-5000-0030',
        tenure: '7 years',
        children: [
          {
            id: 'div-teknik-keandalan',
            name: 'Divisi Teknik dan Jaminan Keandalan',
            type: 'division',
            head: 'Ir. Bambang Sutrisno, MT',
            position: 'Division Head - Engineering & Reliability',
            photo: 'https://ui-avatars.com/api/?name=Bambang+Sutrisno&size=150&background=1e40af&color=ffffff&bold=true&rounded=true',
            employeeCount: 200,
            children: []
          },
          {
            id: 'sbu-currency-solution',
            name: 'Strategic Business Unit Currency Solution',
            type: 'sbu',
            head: 'Dr. Dewi Maharani, PhD',
            position: 'Head of SBU Currency Solution',
            photo: 'https://ui-avatars.com/api/?name=Dewi+Maharani&size=150&background=7c2d12&color=ffffff&bold=true&rounded=true',
            employeeCount: 250,
            children: []
          },
          {
            id: 'sbu-high-security',
            name: 'Strategic Business Unit High Security Solution',
            type: 'sbu',
            head: 'Dr. Joko Widodo, ST',
            position: 'Head of SBU High Security',
            photo: 'https://ui-avatars.com/api/?name=Joko+Widodo&size=150&background=be185d&color=ffffff&bold=true&rounded=true',
            employeeCount: 200,
            children: []
          },
          {
            id: 'div-riset-pengembangan',
            name: 'Divisi Riset dan Pengembangan',
            type: 'division',
            head: 'Prof. Dr. Maya Sari, PhD',
            position: 'Division Head - Research & Development',
            photo: 'https://ui-avatars.com/api/?name=Maya+Sari&size=150&background=1f2937&color=ffffff&bold=true&rounded=true',
            employeeCount: 150,
            children: []
          }
        ]
      },
      {
        id: 'dir-sdm-ti',
        name: 'Direktur SDM, Teknologi dan Informasi',
        type: 'director',
        head: 'Gandung Anggoro Murdani',
        position: 'Direktur SDM, Teknologi dan Informasi',
        photo: 'https://ui-avatars.com/api/?name=Gandung+Anggoro+Murdani&size=150&background=be185d&color=ffffff&bold=true&rounded=true',
        employeeCount: 700,
        email: 'gandung.anggoro@permata.com',
        phone: '+62 21-5000-0040',
        tenure: '8 years',
        children: [
          {
            id: 'div-pengadaan-fasilitas',
            name: 'Divisi Pengadaan dan Fasilitas Umum',
            type: 'division',
            head: 'Ir. Indra Kusuma, MM',
            position: 'Division Head - Procurement & Facilities',
            photo: 'https://ui-avatars.com/api/?name=Indra+Kusuma&size=150&background=059669&color=ffffff&bold=true&rounded=true',
            employeeCount: 150,
            children: []
          },
          {
            id: 'div-sdm',
            name: 'Divisi Sumber Daya Manusia',
            type: 'division',
            head: 'Prof. Dr. Sarah Wijaya, PhD',
            position: 'Division Head - Human Resources',
            photo: 'https://ui-avatars.com/api/?name=Sarah+Wijaya&size=150&background=7c3aed&color=ffffff&bold=true&rounded=true',
            employeeCount: 200,
            children: [
              {
                id: 'sdms',
                name: 'SDMS (Sistem Desenvolvimento dan Manajemen SDM)',
                type: 'department',
                head: 'Melinda Rizki Utami',
                position: 'Department Head SDMS',
                photo: 'https://ui-avatars.com/api/?name=Melinda+Rizki+Utami&size=150&background=7c3aed&color=ffffff&bold=true&rounded=true',
                employeeCount: 12,
                email: 'melinda.rizki@permata.com',
                phone: '+62 812-3456-7890',
                tenure: '4 months',
                children: []
              }
            ]
          },
          {
            id: 'div-pengamanan-k3',
            name: 'Divisi Pengamanan, K3 dan Lingkungan',
            type: 'division',
            head: 'Dr. Bambang Haryanto, SH',
            position: 'Division Head - Security, HSE & Environment',
            photo: 'https://ui-avatars.com/api/?name=Bambang+Haryanto&size=150&background=ea580c&color=ffffff&bold=true&rounded=true',
            employeeCount: 180,
            children: []
          },
          {
            id: 'div-teknologi-informasi',
            name: 'Divisi Teknologi dan Informasi',
            type: 'division',
            head: 'Dr. Rudi Hartono, PhD',
            position: 'Division Head - Technology & Information',
            photo: 'https://ui-avatars.com/api/?name=Rudi+Hartono&size=150&background=1e40af&color=ffffff&bold=true&rounded=true',
            employeeCount: 170,
            children: []
          }
        ]
      }
    ]
  },
  departments: [
    {
      id: 1,
      name: 'SDMS',
      fullName: 'Sistem Desenvolvimento dan Manajemen SDM',
      head: 'Melinda Rizki Utami',
      employeeCount: 12,
      division: 'SDM',
      budget: 'Rp 4.2M', // Updated based on INKINDO 2025 standards
      location: 'Lantai 3, Gedung Utama',
      description: 'Bertanggung jawab atas pengembangan sistem dan perencanaan SDM perusahaan dengan anggaran berdasarkan standar INKINDO 2025',
      subDepartments: [
        {
          id: 11,
          name: 'Pengembangan Sistem',
          head: 'Ahmad Fadli',
          employeeCount: 6
        },
        {
          id: 12,
          name: 'Perencanaan SDM',
          head: 'Siti Nurhaliza',
          employeeCount: 6
        }
      ]
    }
  ]
};

// Melinda's Talent Data
export const talentsData = [
  {
    id: 1,
    name: 'Melinda Rizki Utami',
    position: 'Kepala Seksi SDMS',
    department: 'SDMS',
    division: 'SDM',
    level: 'Manager',
    performance: 90,
    potential: 'High',
    experience: '4 years',
    joinDate: '2020-01-15',
    lastPromotion: '2024-01-15',
    nextReviewDate: '2025-12-15',
    skills: [
      { name: 'Leadership', level: 4.8, category: 'Soft Skills' },
      { name: 'Project Management', level: 4.5, category: 'Management' },
      { name: 'Strategic Planning', level: 4.3, category: 'Management' },
      { name: 'Team Development', level: 4.6, category: 'Soft Skills' },
      { name: 'System Development', level: 4.2, category: 'Technical' }
    ],
    achievements: [
      'Led successful implementation of new HRIS system',
      'Improved team performance by 30%',
      'Completed Leadership Excellence Program',
      'Reduced system development time by 25%'
    ],
    goals: [
      { title: 'Complete MBA Program', dueDate: '2025-12-31', progress: 70 },
      { title: 'Implement AI-based HR Analytics', dueDate: '2025-10-30', progress: 45 },
      { title: 'Develop Succession Planning Framework', dueDate: '2025-11-30', progress: 30 }
    ],
    photo: 'https://ui-avatars.com/api/?name=Melinda+Rizki+Utami&size=100&background=7c3aed&color=ffffff&bold=true&rounded=true',
    email: 'melinda.rizki@permata.com',
    phone: '+62 812-3456-7890',
    address: 'Jakarta Selatan',
    education: 'S1 Psikologi - Universitas Indonesia',
    certifications: ['PMP', 'SHRM-CP', 'Certified Scrum Master', 'AWS Solutions Architect']
  }
];

// Career Paths Data
export const careerPathsData = [
  {
    id: 1,
    title: 'Management Track - HR & Administration',
    description: 'Career progression for HR and administrative professionals',
    levels: [
      { level: 1, title: 'HR Assistant', requirements: ['HR degree', 'Basic HR knowledge'], duration: '1-2 years' },
      { level: 2, title: 'HR Specialist', requirements: ['2+ years experience', 'Specialized skills'], duration: '2-3 years' },
      { level: 3, title: 'Senior HR Specialist', requirements: ['4+ years experience', 'Project leadership'], duration: '2-3 years' },
      { level: 4, title: 'HR Manager/Section Head', requirements: ['Team management', 'Strategic HR knowledge'], duration: '3-4 years' },
      { level: 5, title: 'HR Director/Department Head', requirements: ['Executive experience', 'Business acumen'], duration: 'Open-ended' }
    ]
  }
];

// Announcements for Melinda's view
export const announcementsData = [
  {
    id: 1,
    title: 'Talent Event 2025 akan dibuka pada bulan November 2025',
    date: '2025-07-15',
    type: 'event',
    priority: 'high',
    description: 'Program evaluasi dan pengembangan talent tahunan untuk semua karyawan'
  },
  {
    id: 2,
    title: 'Implementasi Standar Biaya INKINDO 2025',
    date: '2025-08-14',
    type: 'policy',
    priority: 'high',
    description: 'Penerapan standar biaya pengembangan dan pelatihan karyawan berdasarkan acuan INKINDO 2025 untuk konsistensi dan transparansi anggaran SDM'
  },
  {
    id: 3,
    title: 'Training Leadership Excellence - Batch 3',
    date: '2025-08-01',
    type: 'training',
    priority: 'medium',
    description: 'Program pelatihan kepemimpinan untuk manager dan supervisor dengan biaya sesuai standar INKINDO 2025'
  }
];

// Timeline Data
export const timelineData = [
  {
    id: 1,
    title: 'Pengisian Aspirasi (Career Plan)',
    date: 'Juli 2025',
    status: 'current',
    description: 'Pengisian aspirasi karir untuk periode 2025-2026'
  },
  {
    id: 2,
    title: 'September 2025: Pembukaan Talent Event',
    date: 'September 2025',
    status: 'upcoming',
    description: 'Pembukaan resmi talent event untuk semua departemen'
  },
  {
    id: 3,
    title: 'Desember 2025: Finalisasi Talent Event',
    date: 'Desember 2025',
    status: 'upcoming',
    description: 'Evaluasi dan finalisasi hasil talent event'
  }
];

// Performance Rating Scale
export const performanceScale = [
  { value: 90, label: 'Outstanding', color: 'bg-green-500' },
  { value: 80, label: 'Exceeds Expectations', color: 'bg-blue-500' },
  { value: 70, label: 'Meets Expectations', color: 'bg-yellow-500' },
  { value: 60, label: 'Below Expectations', color: 'bg-orange-500' },
  { value: 50, label: 'Unsatisfactory', color: 'bg-red-500' }
];

// Skill Categories
export const skillCategories = [
  'Technical',
  'Soft Skills',
  'Management',
  'HR',
  'Training'
];

// INKINDO 2025 Cost Reference Data
export const inkindoCostData = {
  salaryRanges: {
    junior: { min: 10000000, max: 15000000 }, // Rp 10-15 juta
    staff: { min: 12000000, max: 18000000 }, // Rp 12-18 juta
    senior: { min: 18000000, max: 30000000 }, // Rp 18-30 juta
    supervisor: { min: 25000000, max: 40000000 }, // Rp 25-40 juta
    manager: { min: 40000000, max: 60000000 }, // Rp 40-60 juta
    director: { min: 60000000, max: 100000000 } // Rp 60-100 juta
  },
  trainingCosts: {
    basic: { min: 15000000, max: 25000000 }, // Rp 15-25 juta/tahun
    intermediate: { min: 25000000, max: 50000000 }, // Rp 25-50 juta/tahun
    advanced: { min: 50000000, max: 80000000 }, // Rp 50-80 juta/tahun
    executive: { min: 75000000, max: 150000000 } // Rp 75-150 juta/tahun
  },
  developmentCosts: {
    junior: { min: 8000000, max: 15000000 }, // Rp 8-15 juta/tahun
    staff: { min: 12000000, max: 20000000 }, // Rp 12-20 juta/tahun
    senior: { min: 20000000, max: 35000000 }, // Rp 20-35 juta/tahun
    manager: { min: 35000000, max: 60000000 }, // Rp 35-60 juta/tahun
    director: { min: 50000000, max: 100000000 } // Rp 50-100 juta/tahun
  },
  certificationCosts: {
    professional: 25000000, // Rp 25 juta
    specialist: 40000000, // Rp 40 juta
    expert: 60000000, // Rp 60 juta
    master: 100000000 // Rp 100 juta
  },
  projectCosts: {
    systemDevelopment: {
      hourlyRate: 500000, // Rp 500,000/jam
      dailyRate: 4000000, // Rp 4,000,000/hari
      monthlyRate: 80000000 // Rp 80,000,000/bulan
    },
    consultation: {
      hourlyRate: 750000, // Rp 750,000/jam
      dailyRate: 6000000, // Rp 6,000,000/hari
      monthlyRate: 120000000 // Rp 120,000,000/bulan
    },
    training: {
      hourlyRate: 1000000, // Rp 1,000,000/jam
      dailyRate: 8000000, // Rp 8,000,000/hari
      monthlyRate: 150000000 // Rp 150,000,000/bulan
    }
  }
};

// Updated Training Programs with INKINDO 2025 Cost Reference
export const trainingPrograms = [
  {
    id: 1,
    title: 'Leadership Excellence Program',
    description: 'Program pelatihan kepemimpinan komprehensif berdasarkan standar INKINDO 2025',
    duration: '6 bulan',
    cost: 'Rp 75-100 juta',
    category: 'Leadership',
    level: 'Advanced',
    provider: 'Certified INKINDO Partner',
    curriculum: [
      'Strategic Leadership',
      'Change Management',
      'Team Development',
      'Business Acumen'
    ]
  },
  {
    id: 2,
    title: 'Technical Certification Program',
    description: 'Sertifikasi teknis dengan standar biaya INKINDO 2025',
    duration: '3 bulan',
    cost: 'Rp 40-60 juta',
    category: 'Technical',
    level: 'Intermediate',
    provider: 'INKINDO Certified Institution',
    curriculum: [
      'System Architecture',
      'Project Management',
      'Quality Assurance',
      'Technology Innovation'
    ]
  },
  {
    id: 3,
    title: 'HR Professional Development',
    description: 'Program pengembangan profesional HR sesuai standar INKINDO 2025',
    duration: '4 bulan',
    cost: 'Rp 50-75 juta',
    category: 'HR',
    level: 'Professional',
    provider: 'INKINDO Partner Academy',
    curriculum: [
      'Talent Management',
      'Organizational Development',
      'Employee Relations',
      'HR Analytics'
    ]
  }
];
