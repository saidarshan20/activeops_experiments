/* =============================================================
   ACTIVEOPS — Mock / Stub Data
   Used for all non-auth pages until real API is wired
   ============================================================= */
import type { Employee, Requirement, Allocation, Proposal, Training, ApprovalRequest } from '../types';

export const MOCK_EMPLOYEES: Employee[] = [
  { id: 'e1', portalId: '234567', name: 'Rohan Mehta',    email: 'rohan@nttdata.com',   phone: '+91 98001 11111', department: 'Engineering',  designation: 'Software Engineer',     skills: ['React', 'Node.js', 'TypeScript'], status: 'active',  joiningDate: '2022-03-15' },
  { id: 'e2', portalId: '234568', name: 'Ananya Singh',   email: 'ananya@nttdata.com',  phone: '+91 98001 22222', department: 'QA',           designation: 'QA Analyst',            skills: ['Selenium', 'Cypress', 'JIRA'],   status: 'bench',   joiningDate: '2021-07-01' },
  { id: 'e3', portalId: '234569', name: 'Karan Joshi',    email: 'karan@nttdata.com',   phone: '+91 98001 33333', department: 'Data',         designation: 'Data Engineer',         skills: ['Python', 'Spark', 'SQL'],        status: 'active',  joiningDate: '2020-11-20' },
  { id: 'e4', portalId: '234570', name: 'Meena Pillai',   email: 'meena@nttdata.com',   phone: '+91 98001 44444', department: 'DevOps',       designation: 'DevOps Engineer',       skills: ['AWS', 'Terraform', 'Docker'],   status: 'bench',   joiningDate: '2023-01-10' },
  { id: 'e5', portalId: '234571', name: 'Arjun Kapoor',   email: 'arjun@nttdata.com',   phone: '+91 98001 55555', department: 'Engineering',  designation: 'Senior Developer',      skills: ['Java', 'Spring Boot', 'Kafka'], status: 'active',  joiningDate: '2019-05-05' },
  { id: 'e6', portalId: '234572', name: 'Divya Nair',     email: 'divya@nttdata.com',   phone: '+91 98001 66666', department: 'BA',           designation: 'Business Analyst',      skills: ['Jira', 'Confluence', 'Excel'],  status: 'active',  joiningDate: '2021-09-15' },
  { id: 'e7', portalId: '234573', name: 'Sanjay Kumar',   email: 'sanjay@nttdata.com',  phone: '+91 98001 77777', department: 'Engineering',  designation: 'Tech Lead',             skills: ['Go', 'gRPC', 'Kubernetes'],     status: 'exited',  joiningDate: '2018-02-20', exitDate: '2024-12-31' },
  { id: 'e8', portalId: '234574', name: 'Pooja Verma',    email: 'pooja@nttdata.com',   phone: '+91 98001 88888', department: 'Design',       designation: 'UX Designer',           skills: ['Figma', 'Adobe XD', 'CSS'],     status: 'active',  joiningDate: '2022-08-01' },
];

export const MOCK_REQUIREMENTS: Requirement[] = [
  { id: 'r1', rrId: 'RR-2024-001', account: 'JP Morgan',     position: 'Senior React Developer',  techStack: ['React', 'TypeScript', 'GraphQL'], openDate: '2024-11-01', status: 'open',        priority: 'high'   },
  { id: 'r2', rrId: 'RR-2024-002', account: 'Goldman Sachs', position: 'Data Engineer',           techStack: ['Python', 'Spark', 'AWS'],          openDate: '2024-10-15', status: 'in_progress', priority: 'high'   },
  { id: 'r3', rrId: 'RR-2024-003', account: 'HSBC',          position: 'DevOps Engineer',         techStack: ['Terraform', 'GCP', 'Kubernetes'],  openDate: '2024-09-20', status: 'filled',      priority: 'medium' },
  { id: 'r4', rrId: 'RR-2024-004', account: 'Barclays',      position: 'QA Automation Engineer',  techStack: ['Selenium', 'Java', 'Jenkins'],     openDate: '2024-11-10', status: 'open',        priority: 'medium' },
  { id: 'r5', rrId: 'RR-2024-005', account: 'Citi',          position: 'Backend Java Developer',  techStack: ['Java', 'Spring Boot', 'Kafka'],    openDate: '2024-10-01', status: 'cancelled',   priority: 'low'    },
];

export const MOCK_ALLOCATIONS: Allocation[] = [
  { id: 'a1', employeeId: 'e1', employeeName: 'Rohan Mehta',   projectName: 'Digital Banking Platform', account: 'JP Morgan',     startDate: '2024-04-01', endDate: '2025-03-31', status: 'active',    allocationPercentage: 100 },
  { id: 'a2', employeeId: 'e3', employeeName: 'Karan Joshi',   projectName: 'Data Warehouse Migration', account: 'Goldman Sachs', startDate: '2024-01-15', endDate: '2024-12-31', status: 'active',    allocationPercentage: 80  },
  { id: 'a3', employeeId: 'e5', employeeName: 'Arjun Kapoor',  projectName: 'API Gateway Modernization',account: 'HSBC',          startDate: '2023-07-01', endDate: '2024-06-30', status: 'completed', allocationPercentage: 100 },
  { id: 'a4', employeeId: 'e6', employeeName: 'Divya Nair',    projectName: 'CRM Implementation',      account: 'Barclays',      startDate: '2024-09-01',                        status: 'active',    allocationPercentage: 100 },
  { id: 'a5', employeeId: 'e8', employeeName: 'Pooja Verma',   projectName: 'Mobile App Redesign',     account: 'Citi',          startDate: '2025-01-01',                        status: 'upcoming',  allocationPercentage: 100 },
];

export const MOCK_PROPOSALS: Proposal[] = [
  { id: 'p1', employeeId: 'e1', employeeName: 'Rohan Mehta',  requirementId: 'r1', position: 'Senior React Developer',  account: 'JP Morgan',     submittedDate: '2024-11-05', status: 'interview' },
  { id: 'p2', employeeId: 'e3', employeeName: 'Karan Joshi',  requirementId: 'r2', position: 'Data Engineer',           account: 'Goldman Sachs', submittedDate: '2024-10-18', status: 'offered'   },
  { id: 'p3', employeeId: 'e4', employeeName: 'Meena Pillai', requirementId: 'r3', position: 'DevOps Engineer',         account: 'HSBC',          submittedDate: '2024-09-25', status: 'joined'    },
  { id: 'p4', employeeId: 'e2', employeeName: 'Ananya Singh', requirementId: 'r4', position: 'QA Automation Engineer',  account: 'Barclays',      submittedDate: '2024-11-12', status: 'submitted' },
  { id: 'p5', employeeId: 'e5', employeeName: 'Arjun Kapoor', requirementId: 'r1', position: 'Senior React Developer',  account: 'JP Morgan',     submittedDate: '2024-11-06', status: 'rejected'  },
];

export const MOCK_TRAININGS: Training[] = [
  { id: 't1', employeeId: 'e1', employeeName: 'Rohan Mehta',  name: 'AWS Solutions Architect',      issuer: 'Amazon',      completedDate: '2024-06-15', expiryDate: '2027-06-15', status: 'valid'   },
  { id: 't2', employeeId: 'e3', employeeName: 'Karan Joshi',  name: 'Google Professional Data Eng', issuer: 'Google',      completedDate: '2023-11-20', expiryDate: '2025-11-20', status: 'valid'   },
  { id: 't3', employeeId: 'e4', employeeName: 'Meena Pillai', name: 'CKA: Certified Kubernetes',    issuer: 'CNCF',        completedDate: '2022-08-10', expiryDate: '2024-08-10', status: 'expired' },
  { id: 't4', employeeId: 'e5', employeeName: 'Arjun Kapoor', name: 'Oracle Java SE 11',            issuer: 'Oracle',      completedDate: '2024-01-05',                           status: 'valid'   },
  { id: 't5', employeeId: 'e2', employeeName: 'Ananya Singh', name: 'ISTQB Foundation Level',       issuer: 'ISTQB',       completedDate: '2023-03-15',                           status: 'valid'   },
];

export const MOCK_APPROVALS: ApprovalRequest[] = [
  { id: 'ap1', type: 'profile_edit',     requestedBy: 'Rohan Mehta',  requestedById: 'e1', description: 'Updated phone number and emergency contact.', submittedDate: '2024-11-14', status: 'pending' },
  { id: 'ap2', type: 'allocation_date',  requestedBy: 'Ananya Singh', requestedById: 'e2', description: 'Extension request: allocation end date from Dec 31 → Mar 31.',  submittedDate: '2024-11-13', status: 'pending' },
  { id: 'ap3', type: 'certification',    requestedBy: 'Karan Joshi',  requestedById: 'e3', description: 'Added new certification: Google Cloud Professional.', submittedDate: '2024-11-12', status: 'approved' },
  { id: 'ap4', type: 'profile_edit',     requestedBy: 'Meena Pillai', requestedById: 'e4', description: 'Requested designation change to Senior DevOps.', submittedDate: '2024-11-11', status: 'rejected', rejectReason: 'Requires HR approval — please raise an official request.' },
];
