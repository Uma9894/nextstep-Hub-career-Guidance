import React, { useState, useMemo } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  IconButton,
  Fade,
  Slide,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Stack,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Work,
  School,
  TrendingUp,
  AttachMoney,
  Business,
  LocationOn,
  Timeline,
  ArrowBack,
  Code,
  HealthAndSafety,
  AccountBalance,
  Psychology,
  Engineering,
  Security,
  Nature,
  People,
  DesignServices,
  Article,
  LocalHospital,
  Agriculture,
  Hotel,
  Flight,
  Search,
  Share,
  PictureAsPdf,
  Facebook,
  Twitter,
  LinkedIn,
  WhatsApp,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

const StyledCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  boxShadow: '0 8px 32px rgba(25, 118, 210, 0.1)',
  transition: 'all 0.3s ease',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: '0 12px 40px rgba(25, 118, 210, 0.15)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
  },
}));

const CareerImage = styled('img')({
  width: '100%',
  height: '200px',
  objectFit: 'cover',
  borderTopLeftRadius: '4px',
  borderTopRightRadius: '4px',
});

const careerData = {
  'Software Development': {
    icon: <Code />,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    description: "Software development involves creating, testing, and maintaining software applications and systems. It's a dynamic field that requires problem-solving skills and continuous learning.",
    qualifications: [
      "Bachelor's degree in Computer Science or related field",
      'Strong programming fundamentals',
      'Understanding of algorithms and data structures',
      'Knowledge of software development methodologies'
    ],
    skills: ['Programming', 'Problem Solving', 'Team Collaboration', 'Version Control', 'Debugging'],
    salary: {
      entry: '$60,000 - $80,000',
      mid: '$80,000 - $120,000',
      senior: '$120,000 - $200,000+'
    },
    roles: [
      'Frontend Developer',
      'Backend Developer',
      'Full Stack Developer',
      'DevOps Engineer',
      'Software Architect'
    ],
    sector: 'Technology',
    environment: 'Office-based or remote, collaborative team setting',
    scope: 'High demand with 22% projected growth over the next decade'
  },
  'Healthcare': {
    icon: <HealthAndSafety />,
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80",
    description: 'Healthcare professionals provide medical care, treatment, and support to patients in various settings.',
    qualifications: [
      'Medical degree or nursing qualification',
      'State licensure',
      'Clinical experience',
      'Strong communication skills'
    ],
    skills: ['Patient Care', 'Medical Knowledge', 'Communication', 'Critical Thinking'],
    salary: {
      entry: '$50,000 - $70,000',
      mid: '$70,000 - $100,000',
      senior: '$100,000 - $200,000+'
    },
    roles: [
      'Physician',
      'Registered Nurse',
      'Healthcare Administrator',
      'Physical Therapist',
      'Medical Researcher'
    ],
    sector: 'Healthcare',
    environment: 'Hospitals, clinics, private practices',
    scope: 'Growing demand with 15% projected growth'
  },
  'Finance': {
    icon: <AccountBalance />,
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    description: 'Finance professionals manage money, investments, and financial planning for individuals and organizations.',
    qualifications: [
      "Bachelor's degree in Finance or related field",
      'Financial certifications (CFA, CPA)',
      'Analytical skills',
      'Knowledge of financial markets'
    ],
    skills: ['Financial Analysis', 'Risk Management', 'Investment Strategies', 'Accounting'],
    salary: {
      entry: '$55,000 - $75,000',
      mid: '$75,000 - $120,000',
      senior: '$120,000 - $250,000+'
    },
    roles: [
      'Financial Analyst',
      'Investment Banker',
      'Financial Planner',
      'Risk Manager',
      'Portfolio Manager'
    ],
    sector: 'Financial Services',
    environment: 'Office-based, client meetings',
    scope: 'Steady growth with 10% projected increase'
  },
  'Engineering': {
    icon: <Engineering />,
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    description: 'Engineers design, build, and maintain systems, structures, and products across various industries.',
    qualifications: [
      "Bachelor's degree in Engineering",
      'Professional Engineer (PE) license',
      'Technical expertise',
      'Problem-solving skills'
    ],
    skills: ['Technical Design', 'Mathematics', 'Project Management', 'Problem Solving'],
    salary: {
      entry: '$65,000 - $85,000',
      mid: '$85,000 - $130,000',
      senior: '$130,000 - $200,000+'
    },
    roles: [
      'Mechanical Engineer',
      'Electrical Engineer',
      'Civil Engineer',
      'Chemical Engineer',
      'Systems Engineer'
    ],
    sector: 'Engineering',
    environment: 'Office, field work, manufacturing plants',
    scope: 'Moderate growth with 8% projected increase'
  },
  'Psychology': {
    icon: <Psychology />,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1376&q=80",
    description: 'Psychologists study human behavior and mental processes, providing therapy and counseling services.',
    qualifications: [
      'Doctoral degree in Psychology',
      'State licensure',
      'Clinical experience',
      'Research skills'
    ],
    skills: ['Counseling', 'Research', 'Communication', 'Analysis'],
    salary: {
      entry: '$45,000 - $65,000',
      mid: '$65,000 - $100,000',
      senior: '$100,000 - $150,000+'
    },
    roles: [
      'Clinical Psychologist',
      'Counseling Psychologist',
      'School Psychologist',
      'Industrial Psychologist',
      'Research Psychologist'
    ],
    sector: 'Mental Health',
    environment: 'Private practice, hospitals, schools',
    scope: 'Growing demand with 14% projected growth'
  },
  'Data Science': {
    icon: <TrendingUp />,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    description: 'Data scientists analyze complex data sets to extract insights and make data-driven decisions.',
    qualifications: [
      "Bachelor's degree in Data Science or related field",
      'Strong statistical knowledge',
      'Programming skills (Python, R)',
      'Machine learning expertise'
    ],
    skills: ['Data Analysis', 'Machine Learning', 'Statistical Modeling', 'Data Visualization'],
    salary: {
      entry: '$70,000 - $90,000',
      mid: '$90,000 - $130,000',
      senior: '$130,000 - $200,000+'
    },
    roles: [
      'Data Analyst',
      'Machine Learning Engineer',
      'Data Engineer',
      'Business Intelligence Analyst',
      'Data Scientist'
    ],
    sector: 'Technology',
    environment: 'Office-based, collaborative teams',
    scope: 'High demand with 25% projected growth'
  },
  'Marketing': {
    icon: <Business />,
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    description: 'Marketing professionals develop strategies to promote products and services to target audiences.',
    qualifications: [
      "Bachelor's degree in Marketing or related field",
      'Digital marketing knowledge',
      'Analytical skills',
      'Creative thinking'
    ],
    skills: ['Digital Marketing', 'Content Creation', 'Market Research', 'Social Media Management'],
    salary: {
      entry: '$45,000 - $65,000',
      mid: '$65,000 - $100,000',
      senior: '$100,000 - $150,000+'
    },
    roles: [
      'Marketing Manager',
      'Digital Marketing Specialist',
      'Content Strategist',
      'Brand Manager',
      'Market Research Analyst'
    ],
    sector: 'Business',
    environment: 'Office-based, client meetings',
    scope: 'Steady growth with 12% projected increase'
  },
  'Education': {
    icon: <School />,
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1422&q=80",
    description: 'Educators teach and mentor students in various academic subjects and life skills.',
    qualifications: [
      "Bachelor's degree in Education",
      'Teaching certification',
      'Subject matter expertise',
      'Classroom management skills'
    ],
    skills: ['Teaching', 'Curriculum Development', 'Classroom Management', 'Student Assessment'],
    salary: {
      entry: '$40,000 - $55,000',
      mid: '$55,000 - $80,000',
      senior: '$80,000 - $120,000+'
    },
    roles: [
      'Elementary Teacher',
      'High School Teacher',
      'College Professor',
      'Special Education Teacher',
      'Curriculum Developer'
    ],
    sector: 'Education',
    environment: 'Schools, universities, educational institutions',
    scope: 'Steady demand with 8% projected growth'
  },
  'Law': {
    icon: <AccountBalance />,
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    description: 'Lawyers provide legal advice and representation to individuals and organizations.',
    qualifications: [
      'Juris Doctor (JD) degree',
      'State bar admission',
      'Legal research skills',
      'Strong communication abilities'
    ],
    skills: ['Legal Research', 'Case Analysis', 'Negotiation', 'Courtroom Advocacy'],
    salary: {
      entry: '$60,000 - $90,000',
      mid: '$90,000 - $150,000',
      senior: '$150,000 - $300,000+'
    },
    roles: [
      'Corporate Lawyer',
      'Criminal Defense Attorney',
      'Family Lawyer',
      'Intellectual Property Lawyer',
      'Environmental Lawyer'
    ],
    sector: 'Legal',
    environment: 'Law firms, courts, corporate offices',
    scope: 'Moderate growth with 9% projected increase'
  },
  'Architecture': {
    icon: <Engineering />,
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    description: 'Architects design buildings and structures, considering functionality, safety, and aesthetics.',
    qualifications: [
      "Bachelor's degree in Architecture",
      'Architectural license',
      'Design skills',
      'Technical knowledge'
    ],
    skills: ['Architectural Design', 'CAD Software', 'Building Codes', 'Project Management'],
    salary: {
      entry: '$50,000 - $70,000',
      mid: '$70,000 - $100,000',
      senior: '$100,000 - $150,000+'
    },
    roles: [
      'Residential Architect',
      'Commercial Architect',
      'Urban Planner',
      'Interior Designer',
      'Landscape Architect'
    ],
    sector: 'Construction',
    environment: 'Architecture firms, construction sites',
    scope: 'Steady growth with 7% projected increase'
  },
  'Cybersecurity': {
    icon: <Security />,
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    description: 'Cybersecurity professionals protect computer systems and networks from digital threats.',
    qualifications: [
      "Bachelor's degree in Cybersecurity or related field",
      'Security certifications',
      'Technical expertise',
      'Problem-solving skills'
    ],
    skills: ['Network Security', 'Ethical Hacking', 'Risk Assessment', 'Incident Response'],
    salary: {
      entry: '$70,000 - $90,000',
      mid: '$90,000 - $130,000',
      senior: '$130,000 - $200,000+'
    },
    roles: [
      'Security Analyst',
      'Penetration Tester',
      'Security Consultant',
      'Security Architect',
      'Chief Information Security Officer'
    ],
    sector: 'Technology',
    environment: 'Office-based, remote work possible',
    scope: 'High demand with 30% projected growth'
  },
  'Environmental Science': {
    icon: <Nature />,
    image: "https://images.unsplash.com/photo-1511497584788-876760111969?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    description: 'Environmental scientists study and protect the natural environment and human health.',
    qualifications: [
      "Bachelor's degree in Environmental Science",
      'Field research experience',
      'Analytical skills',
      'Knowledge of environmental regulations'
    ],
    skills: ['Environmental Assessment', 'Data Collection', 'Research', 'Policy Analysis'],
    salary: {
      entry: '$45,000 - $65,000',
      mid: '$65,000 - $90,000',
      senior: '$90,000 - $130,000+'
    },
    roles: [
      'Environmental Consultant',
      'Conservation Scientist',
      'Environmental Engineer',
      'Sustainability Specialist',
      'Environmental Policy Analyst'
    ],
    sector: 'Environmental',
    environment: 'Field work, office-based, laboratories',
    scope: 'Growing demand with 15% projected growth'
  },
  'Human Resources': {
    icon: <People />,
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80",
    description: 'HR professionals manage employee relations, recruitment, and organizational development.',
    qualifications: [
      "Bachelor's degree in HR or related field",
      'HR certifications',
      'Interpersonal skills',
      'Knowledge of labor laws'
    ],
    skills: ['Recruitment', 'Employee Relations', 'Training & Development', 'HR Management'],
    salary: {
      entry: '$45,000 - $60,000',
      mid: '$60,000 - $90,000',
      senior: '$90,000 - $150,000+'
    },
    roles: [
      'HR Manager',
      'Recruiter',
      'Training Specialist',
      'Compensation Analyst',
      'HR Director'
    ],
    sector: 'Business',
    environment: 'Office-based, corporate settings',
    scope: 'Steady growth with 10% projected increase'
  },
  'Graphic Design': {
    icon: <DesignServices />,
    image: "https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    description: 'Graphic designers create visual content for various media and communication purposes.',
    qualifications: [
      "Bachelor's degree in Graphic Design",
      'Portfolio of work',
      'Design software proficiency',
      'Creative skills'
    ],
    skills: ['Visual Design', 'Typography', 'Branding', 'Digital Illustration'],
    salary: {
      entry: '$40,000 - $55,000',
      mid: '$55,000 - $80,000',
      senior: '$80,000 - $120,000+'
    },
    roles: [
      'Graphic Designer',
      'Art Director',
      'UI/UX Designer',
      'Brand Designer',
      'Creative Director'
    ],
    sector: 'Creative',
    environment: 'Design studios, advertising agencies',
    scope: 'Moderate growth with 8% projected increase'
  },
  'Journalism': {
    icon: <Article />,
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    description: 'Journalists research, write, and report news stories across various media platforms.',
    qualifications: [
      "Bachelor's degree in Journalism or related field",
      'Writing skills',
      'Research abilities',
      'Media law knowledge'
    ],
    skills: ['News Writing', 'Investigative Reporting', 'Interviewing', 'Multimedia Production'],
    salary: {
      entry: '$35,000 - $50,000',
      mid: '$50,000 - $80,000',
      senior: '$80,000 - $120,000+'
    },
    roles: [
      'News Reporter',
      'Editor',
      'Investigative Journalist',
      'Broadcast Journalist',
      'Content Writer'
    ],
    sector: 'Media',
    environment: 'Newsrooms, field reporting, remote work',
    scope: 'Moderate growth with 7% projected increase'
  },
  'Medicine': {
    icon: <LocalHospital />,
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    description: 'Medical professionals diagnose and treat illnesses, and promote overall health.',
    qualifications: [
      'Medical degree (MD or DO)',
      'Medical license',
      'Residency training',
      'Specialty certification'
    ],
    skills: ['Diagnosis', 'Treatment Planning', 'Patient Care', 'Medical Procedures'],
    salary: {
      entry: '$60,000 - $80,000',
      mid: '$80,000 - $200,000',
      senior: '$200,000 - $400,000+'
    },
    roles: [
      'General Practitioner',
      'Specialist Physician',
      'Surgeon',
      'Medical Researcher',
      'Medical Director'
    ],
    sector: 'Healthcare',
    environment: 'Hospitals, clinics, private practice',
    scope: 'High demand with 18% projected growth'
  },
  'Social Work': {
    icon: <People />,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1376&q=80",
    description: 'Social workers help individuals and communities overcome challenges and improve well-being.',
    qualifications: [
      "Bachelor's or Master's in Social Work",
      'State licensure',
      'Field experience',
      'Counseling skills'
    ],
    skills: ['Case Management', 'Counseling', 'Advocacy', 'Community Outreach'],
    salary: {
      entry: '$35,000 - $45,000',
      mid: '$45,000 - $60,000',
      senior: '$60,000 - $80,000+'
    },
    roles: [
      'Clinical Social Worker',
      'Child Welfare Specialist',
      'School Social Worker',
      'Medical Social Worker',
      'Social Work Administrator'
    ],
    sector: 'Social Services',
    environment: 'Social service agencies, schools, hospitals',
    scope: 'Growing demand with 16% projected growth'
  },
  'Agriculture': {
    icon: <Agriculture />,
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    description: 'Agricultural professionals work in farming, food production, and natural resource management.',
    qualifications: [
      "Bachelor's degree in Agriculture or related field",
      'Technical knowledge',
      'Practical experience',
      'Business skills'
    ],
    skills: ['Crop Management', 'Animal Husbandry', 'Agricultural Technology', 'Business Management'],
    salary: {
      entry: '$40,000 - $55,000',
      mid: '$55,000 - $80,000',
      senior: '$80,000 - $120,000+'
    },
    roles: [
      'Farm Manager',
      'Agricultural Scientist',
      'Agronomist',
      'Agricultural Engineer',
      'Food Production Manager'
    ],
    sector: 'Agriculture',
    environment: 'Farms, research facilities, agricultural businesses',
    scope: 'Steady growth with 9% projected increase'
  },
  'Hospitality': {
    icon: <Hotel />,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    description: 'Hospitality professionals provide services in hotels, restaurants, and tourism.',
    qualifications: [
      "Bachelor's degree in Hospitality Management",
      'Customer service skills',
      'Management training',
      'Industry experience'
    ],
    skills: ['Customer Service', 'Event Planning', 'Hotel Management', 'Food Service'],
    salary: {
      entry: '$30,000 - $45,000',
      mid: '$45,000 - $70,000',
      senior: '$70,000 - $100,000+'
    },
    roles: [
      'Hotel Manager',
      'Restaurant Manager',
      'Event Planner',
      'Tourism Director',
      'Hospitality Consultant'
    ],
    sector: 'Service',
    environment: 'Hotels, restaurants, resorts, event venues',
    scope: 'Moderate growth with 8% projected increase'
  },
  'Aviation': {
    icon: <Flight />,
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109dd05?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
    description: 'Aviation professionals work in aircraft operations, maintenance, and air traffic control.',
    qualifications: [
      "Bachelor's degree in Aviation or related field",
      'Pilot license or technical certification',
      'Safety training',
      'Technical knowledge'
    ],
    skills: ['Flight Operations', 'Aircraft Maintenance', 'Air Traffic Control', 'Safety Management'],
    salary: {
      entry: '$50,000 - $70,000',
      mid: '$70,000 - $120,000',
      senior: '$120,000 - $200,000+'
    },
    roles: [
      'Commercial Pilot',
      'Air Traffic Controller',
      'Aircraft Mechanic',
      'Aviation Manager',
      'Flight Instructor'
    ],
    sector: 'Transportation',
    environment: 'Airports, aircraft, control towers',
    scope: 'Growing demand with 12% projected growth'
  }
};

const CareerInfo = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedCareer, setSelectedCareer] = useState(location.state?.selectedCareer || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSector, setSelectedSector] = useState('');
  const [selectedSalaryRange, setSelectedSalaryRange] = useState('');
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [shareDialogOpen, setShareDialogOpen] = useState(false);

  // Get unique sectors, skills, and salary ranges
  const sectors = useMemo(() => {
    const uniqueSectors = new Set();
    Object.values(careerData).forEach(career => uniqueSectors.add(career.sector));
    return Array.from(uniqueSectors);
  }, []);

  const allSkills = useMemo(() => {
    const uniqueSkills = new Set();
    Object.values(careerData).forEach(career => {
      career.skills.forEach(skill => uniqueSkills.add(skill));
    });
    return Array.from(uniqueSkills);
  }, []);

  const salaryRanges = ['Entry', 'Mid', 'Senior'];

  const handleCareerClick = (career) => {
    setSelectedCareer(career);
  };

  const handleBack = () => {
    setSelectedCareer(null);
  };

  const filteredCareers = useMemo(() => {
    return Object.entries(careerData).filter(([careerName, career]) => {
      // Search by name
      const matchesSearch = careerName.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Filter by sector
      const matchesSector = !selectedSector || career.sector === selectedSector;
      
      // Filter by salary range
      const matchesSalary = !selectedSalaryRange || 
        (selectedSalaryRange === 'Entry' && career.salary.entry) ||
        (selectedSalaryRange === 'Mid' && career.salary.mid) ||
        (selectedSalaryRange === 'Senior' && career.salary.senior);
      
      // Filter by skills
      const matchesSkills = selectedSkills.length === 0 || 
        selectedSkills.every(skill => career.skills.includes(skill));
      
      return matchesSearch && matchesSector && matchesSalary && matchesSkills;
    });
  }, [searchQuery, selectedSector, selectedSalaryRange, selectedSkills]);

  const generatePDF = (career, data) => {
    const doc = new jsPDF();
    
    // Add title
    doc.setFontSize(20);
    doc.text(career, 20, 20);
    
    // Add description
    doc.setFontSize(12);
    doc.text('Description:', 20, 30);
    doc.setFontSize(10);
    const descriptionLines = doc.splitTextToSize(data.description, 170);
    doc.text(descriptionLines, 20, 40);
    
    // Add qualifications
    doc.setFontSize(12);
    doc.text('Required Qualifications:', 20, 60);
    doc.setFontSize(10);
    data.qualifications.forEach((qual, index) => {
      doc.text(`• ${qual}`, 20, 70 + (index * 7));
    });
    
    // Add skills
    doc.setFontSize(12);
    doc.text('Key Skills:', 20, 100);
    doc.setFontSize(10);
    data.skills.forEach((skill, index) => {
      doc.text(`• ${skill}`, 20, 110 + (index * 7));
    });
    
    // Add salary information
    doc.setFontSize(12);
    doc.text('Salary Information:', 20, 140);
    doc.setFontSize(10);
    doc.text(`Entry Level: ${data.salary.entry}`, 20, 150);
    doc.text(`Mid Level: ${data.salary.mid}`, 20, 160);
    doc.text(`Senior Level: ${data.salary.senior}`, 20, 170);
    
    // Add career scope
    doc.setFontSize(12);
    doc.text('Career Scope:', 20, 190);
    doc.setFontSize(10);
    const scopeLines = doc.splitTextToSize(data.scope, 170);
    doc.text(scopeLines, 20, 200);
    
    // Save the PDF
    doc.save(`${career}_Career_Details.pdf`);
  };

  const shareCareer = (platform, career, data) => {
    const shareText = `Check out this career opportunity: ${career}\n\n${data.description}\n\nLearn more at NextStepHub!`;
    const shareUrl = window.location.href;
    
    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, '_blank');
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, '_blank');
        break;
      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`, '_blank');
        break;
      default:
        break;
    }
    setShareDialogOpen(false);
  };

  if (selectedCareer) {
    const data = careerData[selectedCareer];
    return (
      <Box sx={{ 
        minHeight: '100vh',
        background: 'white',
        color: 'text.primary',
      }}>
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <Box sx={{ mb: 3, display: 'flex', alignItems: 'center' }}>
            <IconButton onClick={handleBack} sx={{ mr: 2 }}>
              <ArrowBack />
            </IconButton>
            <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
              {selectedCareer}
            </Typography>
            <Box sx={{ ml: 'auto' }}>
              <IconButton onClick={() => generatePDF(selectedCareer, data)} sx={{ mr: 1 }}>
                <PictureAsPdf />
              </IconButton>
              <IconButton onClick={() => setShareDialogOpen(true)}>
                <Share />
              </IconButton>
            </Box>
          </Box>

          <Fade in timeout={1000}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <StyledCard>
                  <CareerImage src={data.image} alt={selectedCareer} />
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                        {selectedCareer}
                      </Typography>
                      <IconButton sx={{ ml: 1, color: 'text.primary' }}>
                        {data.icon}
                      </IconButton>
                    </Box>
                    <Typography variant="body1" sx={{ mb: 2, color: 'text.secondary' }}>
                      {data.description}
                    </Typography>
                  </CardContent>
                </StyledCard>
              </Grid>

              {/* Required Qualifications */}
              <Grid item xs={12} md={6}>
                <StyledCard>
                  <CardContent>
                    <Typography variant="h5" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 2 }}>
                      Required Qualifications
                    </Typography>
                    <List>
                      {data.qualifications.map((qualification, index) => (
                        <ListItem key={index}>
                          <ListItemIcon>
                            <School sx={{ color: 'text.primary' }} />
                          </ListItemIcon>
                          <ListItemText primary={qualification} />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </StyledCard>
              </Grid>

              {/* Key Skills */}
              <Grid item xs={12} md={6}>
                <StyledCard>
                  <CardContent>
                    <Typography variant="h5" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 2 }}>
                      Key Skills
                    </Typography>
                    <List>
                      {data.skills.map((skill, index) => (
                        <ListItem key={index}>
                          <ListItemIcon>
                            <TrendingUp sx={{ color: 'text.primary' }} />
                          </ListItemIcon>
                          <ListItemText primary={skill} />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </StyledCard>
              </Grid>

              {/* Salary Range */}
              <Grid item xs={12} md={6}>
                <StyledCard>
                  <CardContent>
                    <Typography variant="h5" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 2 }}>
                      Salary Range
                    </Typography>
                    <List>
                      <ListItem>
                        <ListItemIcon>
                          <AttachMoney sx={{ color: 'text.primary' }} />
                        </ListItemIcon>
                        <ListItemText 
                          primary="Entry Level"
                          secondary={data.salary.entry}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon>
                          <AttachMoney sx={{ color: 'text.primary' }} />
                        </ListItemIcon>
                        <ListItemText 
                          primary="Mid Level"
                          secondary={data.salary.mid}
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemIcon>
                          <AttachMoney sx={{ color: 'text.primary' }} />
                        </ListItemIcon>
                        <ListItemText 
                          primary="Senior Level"
                          secondary={data.salary.senior}
                        />
                      </ListItem>
                    </List>
                  </CardContent>
                </StyledCard>
              </Grid>

              {/* Job Roles */}
              <Grid item xs={12} md={6}>
                <StyledCard>
                  <CardContent>
                    <Typography variant="h5" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 2 }}>
                      Job Roles
                    </Typography>
                    <List>
                      {data.roles.map((role, index) => (
                        <ListItem key={index}>
                          <ListItemIcon>
                            <Work sx={{ color: 'text.primary' }} />
                          </ListItemIcon>
                          <ListItemText primary={role} />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </StyledCard>
              </Grid>

              {/* Industry Sector */}
              <Grid item xs={12} md={6}>
                <StyledCard>
                  <CardContent>
                    <Typography variant="h5" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 2 }}>
                      Industry Sector
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Business sx={{ color: 'text.primary', mr: 1 }} />
                      <Typography>{data.sector}</Typography>
                    </Box>
                    <Typography variant="h5" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 2 }}>
                      Work Environment
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <LocationOn sx={{ color: 'text.primary', mr: 1 }} />
                      <Typography>{data.environment}</Typography>
                    </Box>
                  </CardContent>
                </StyledCard>
              </Grid>

              {/* Career Scope */}
              <Grid item xs={12} md={6}>
                <StyledCard>
                  <CardContent>
                    <Typography variant="h5" sx={{ color: 'text.primary', fontWeight: 'bold', mb: 2 }}>
                      Career Scope
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Timeline sx={{ color: 'text.primary', mr: 1 }} />
                      <Typography>{data.scope}</Typography>
                    </Box>
                  </CardContent>
                </StyledCard>
              </Grid>
            </Grid>
          </Fade>

          {/* Share Dialog */}
          <Dialog open={shareDialogOpen} onClose={() => setShareDialogOpen(false)}>
            <DialogTitle>Share Career Information</DialogTitle>
            <DialogContent>
              <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 2 }}>
                <IconButton onClick={() => shareCareer('facebook', selectedCareer, data)}>
                  <Facebook sx={{ color: '#1877F2' }} />
                </IconButton>
                <IconButton onClick={() => shareCareer('twitter', selectedCareer, data)}>
                  <Twitter sx={{ color: '#1DA1F2' }} />
                </IconButton>
                <IconButton onClick={() => shareCareer('linkedin', selectedCareer, data)}>
                  <LinkedIn sx={{ color: '#0077B5' }} />
                </IconButton>
                <IconButton onClick={() => shareCareer('whatsapp', selectedCareer, data)}>
                  <WhatsApp sx={{ color: '#25D366' }} />
                </IconButton>
              </Box>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setShareDialogOpen(false)}>Close</Button>
            </DialogActions>
          </Dialog>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{ 
      minHeight: '100vh',
      background: 'white',
      color: 'text.primary',
    }}>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ mb: 3, display: 'flex', alignItems: 'center' }}>
          <IconButton onClick={() => navigate(-1)} sx={{ mr: 2 }}>
            <ArrowBack />
          </IconButton>
          <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
            Career Fields
          </Typography>
        </Box>

        {/* Search and Filter Section */}
        <Box sx={{ mb: 4 }}>
          <Grid container spacing={2}>
            {/* Search Bar */}
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                variant="outlined"
                placeholder="Search careers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* Sector Filter */}
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Filter by Sector</InputLabel>
                <Select
                  value={selectedSector}
                  onChange={(e) => setSelectedSector(e.target.value)}
                  label="Filter by Sector"
                >
                  <MenuItem value="">All Sectors</MenuItem>
                  {sectors.map((sector) => (
                    <MenuItem key={sector} value={sector}>{sector}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Salary Range Filter */}
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Filter by Salary Range</InputLabel>
                <Select
                  value={selectedSalaryRange}
                  onChange={(e) => setSelectedSalaryRange(e.target.value)}
                  label="Filter by Salary Range"
                >
                  <MenuItem value="">All Ranges</MenuItem>
                  {salaryRanges.map((range) => (
                    <MenuItem key={range} value={range}>{range} Level</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Skills Filter */}
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Filter by Skills</InputLabel>
                <Select
                  multiple
                  value={selectedSkills}
                  onChange={(e) => setSelectedSkills(e.target.value)}
                  label="Filter by Skills"
                  renderValue={(selected) => (
                    <Stack direction="row" spacing={1} flexWrap="wrap">
                      {selected.map((value) => (
                        <Chip key={value} label={value} size="small" />
                      ))}
                    </Stack>
                  )}
                >
                  {allSkills.map((skill) => (
                    <MenuItem key={skill} value={skill}>{skill}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Box>

        <Fade in timeout={1000}>
          <Grid container spacing={3}>
            {filteredCareers.map(([career, data], index) => (
              <Grid item xs={12} md={6} lg={4} key={career}>
                <Slide direction="up" in timeout={1000} style={{ transitionDelay: `${index * 100}ms` }}>
                  <StyledCard onClick={() => handleCareerClick(career)} sx={{ cursor: 'pointer' }}>
                    <CareerImage src={data.image} alt={career} />
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        {data.icon}
                        <Typography variant="h6" sx={{ ml: 1 }}>
                          {career}
                        </Typography>
                      </Box>
                      <Typography color="text.secondary" paragraph>
                        {data.description}
      </Typography>
                      <Box sx={{ mt: 2 }}>
                        <Chip
                          label={data.sector}
                          size="small"
                          sx={{ mr: 1, mb: 1 }}
                        />
                        <Chip
                          label={`Entry: ${data.salary.entry}`}
                          size="small"
                          sx={{ mr: 1, mb: 1 }}
                        />
                      </Box>
                    </CardContent>
                  </StyledCard>
                </Slide>
              </Grid>
            ))}
          </Grid>
        </Fade>
      </Container>
    </Box>
  );
};

export default CareerInfo;