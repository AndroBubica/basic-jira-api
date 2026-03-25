const VALID_STATUSES = [
  'Acceptation',
  'Approved',
  'Blocked',
  'Cancelled',
  'Closed',
  'Deployed to PROD',
  'Deployed to Stage',
  'Done',
  'Employee Definitions',
  'Idea Prepared',
  'In Progress',
  'In Review',
  'Open',
  'Pending approval manager',
  'Ready for PI',
  'Ready to Deploy to Test',
  'Resolved',
  'Review',
  'Team refinement',
  'Testing',
  'To Do',
  'Waiting',
];

const VALID_PRIORITIES = [
  'Blocker',
  'Critical',
  'Major',
  'Medium',
  'Minor',
  'None',
  'Trivial',
];

const VALID_PROJECTS = [
  'AM',
  'BUG',
  'COMPLAINT',
  'DEPLOY',
  'DEV',
  'EG',
  'FEG',
  'GA',
  'HRH',
  'IN',
  'INFRA',
  'ITS',
  'MKTECH',
  'OIT',
  'OPF',
  'PA',
  'SB',
  'SNA',
  'SSW',
  'USRSUP',
];

const VALID_CONNECTIONS = ['assignee', 'reporter', 'watcher'];

module.exports = { VALID_STATUSES, VALID_PRIORITIES, VALID_PROJECTS, VALID_CONNECTIONS };
