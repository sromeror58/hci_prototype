import { sampleDocument } from './sampleDocument';
import type { Course } from './types';

const ukTime = 'UK time (GMT)';

export const databasesCourse: Course = {
  id: 'databases',
  code: 'DB',
  name: 'Introduction to Databases',
  term: 'Semester 1, 2026/27 · Sample',
  summary: 'Relational modelling, SQL and the basics of transactions, using sample files.',
  description:
    'The workspace collects the sample database modules, lab times and assessments in the same course layout used by every subject. Staff names and rooms are illustrative.',
  staff: [
    {
      id: 'shah',
      name: 'Dr Priya Shah',
      role: 'Course organiser',
      email: 'priya.shah@example.edu',
    },
    {
      id: 'brooks',
      name: 'Owen Brooks',
      role: 'Teaching assistant',
      email: 'owen.brooks@example.edu',
    },
  ],
  officeHours: [
    {
      id: 'shah-hours',
      who: 'Dr Priya Shah',
      when: 'Wednesdays, 13:00 to 14:00',
      where: 'Informatics Forum 3.45 (sample room)',
    },
    {
      id: 'brooks-hours',
      who: 'Owen Brooks',
      when: 'Fridays, 09:30 to 10:30',
      where: 'Appleton Tower 6.05 (sample room)',
    },
  ],
  schedule: [
    {
      id: 'db-lecture-tue',
      kind: 'Lecture',
      when: 'Tuesdays, 09:00 to 09:50',
      where: 'Appleton Tower, Lecture Theatre B (sample)',
    },
    {
      id: 'db-lecture-fri',
      kind: 'Lecture',
      when: 'Fridays, 09:00 to 09:50',
      where: 'Appleton Tower, Lecture Theatre B (sample)',
    },
    {
      id: 'db-lab',
      kind: 'Lab',
      when: 'Wednesdays, 15:10 to 17:00',
      where: 'Appleton Tower, Lab 6.12 (sample)',
    },
  ],
  weeks: [
    {
      id: 'week-1',
      label: 'Week 1',
      topic: 'The relational model',
      summary: 'Tables, keys and what a row is allowed to mean.',
    },
    {
      id: 'week-2',
      label: 'Week 2',
      topic: 'Entity-relationship modelling',
      summary: 'Drawing a schema before writing queries.',
    },
    {
      id: 'week-3',
      label: 'Week 3',
      topic: 'SQL queries',
      summary: 'Selecting, joining and filtering rows, plus a sample textbook record.',
    },
    {
      id: 'week-4',
      label: 'Week 4',
      topic: 'Normalisation',
      summary: 'Finding repeated data and splitting a schema.',
    },
    {
      id: 'week-5',
      label: 'Week 5',
      topic: 'Transactions and recovery',
      summary: 'Commit, abort and why a schedule can interleave.',
    },
  ],
  resources: [
    {
      id: 'db-week-1-slides',
      weekId: 'week-1',
      title: 'Lecture slides: The relational model',
      kind: 'slides',
      kindLabel: 'Slides',
      summary: 'Sample slides on tables, keys and rows.',
      document: sampleDocument('The relational model', [
        'A relation is a named table with a fixed set of columns.',
        'A primary key identifies one row.',
        'Say what a row represents before you name the columns.',
      ]),
    },
    {
      id: 'db-week-1-notes',
      weekId: 'week-1',
      title: 'Tutorial notes: Tables, keys and example rows',
      kind: 'notes',
      kindLabel: 'Notes',
      summary: 'A short exercise with a two-table example.',
      document: sampleDocument('Tutorial example', [
        'Choose a key for a student table and a course table.',
        'Add one row that should be rejected, and say why.',
        'Keep the example inside this week rather than a new sidebar section.',
      ]),
    },
    {
      id: 'db-week-2-slides',
      weekId: 'week-2',
      title: 'Lecture slides: Entity-relationship modelling',
      kind: 'slides',
      kindLabel: 'Slides',
      summary: 'Sample slides on entities, relationships and cardinality.',
      document: sampleDocument('ER modelling', [
        'Name the entities a student already uses, such as course and assessment.',
        'Mark whether a relationship is one-to-many or many-to-many.',
        'Check the diagram against two example rows before treating it as final.',
      ]),
    },
    {
      id: 'db-week-2-notes',
      weekId: 'week-2',
      title: 'Tutorial notes: Drawing an ER diagram',
      kind: 'notes',
      kindLabel: 'Notes',
      summary: 'A tutorial prompt for a small enrolment diagram.',
      document: sampleDocument('Diagram prompt', [
        'Include student, course and enrolment.',
        'Show which attributes identify each entity.',
        'Write one sentence about a relationship the diagram cannot express.',
      ]),
    },
    {
      id: 'db-week-3-slides',
      weekId: 'week-3',
      title: 'Lecture slides: SQL queries',
      kind: 'slides',
      kindLabel: 'Slides',
      summary: 'Sample slides on SELECT, JOIN and WHERE.',
      document: sampleDocument('SQL queries', [
        'Start from the question, then choose the tables.',
        'A join needs an explicit condition.',
        'Read the result rows against the question before adding another clause.',
      ]),
    },
    {
      id: 'db-week-3-reading',
      weekId: 'week-3',
      title: 'Database System Concepts',
      kind: 'reading',
      kindLabel: 'Reading',
      summary: 'A sample textbook record for the SQL week. The library view is simulated.',
      external: {
        authors: 'Abraham Silberschatz, Henry Korth and S. Sudarshan',
        resourceType: 'Book',
        citation:
          'Illustrative reference for relational query languages. This is not a live library holding.',
        whyUsed:
          'Week 3 lists this book as a sample textbook for SQL. The catalogue record keeps the title visible outside the course page.',
        destination: 'University Library — simulated',
      },
    },
    {
      id: 'db-week-4-slides',
      weekId: 'week-4',
      title: 'Lecture slides: Normalisation',
      kind: 'slides',
      kindLabel: 'Slides',
      summary: 'Sample slides on redundancy and decomposition.',
      document: sampleDocument('Normalisation', [
        'Look for a column that is repeated because of another column.',
        'Split the table only when you can still answer the original questions.',
        'Write down the dependency you are removing.',
      ]),
    },
    {
      id: 'db-week-4-worksheet',
      weekId: 'week-4',
      title: 'Worksheet: Checking a schema for redundancy',
      kind: 'worksheet',
      kindLabel: 'Worksheet',
      summary: 'A sample worksheet about a schema that repeats lecturer names.',
      document: sampleDocument('Schema check', [
        'Circle the columns that repeat for one reason.',
        'Propose a split and name the key of each new table.',
        'State one query that should still be possible after the split.',
      ]),
    },
    {
      id: 'db-week-5-slides',
      weekId: 'week-5',
      title: 'Lecture slides: Transactions and recovery',
      kind: 'slides',
      kindLabel: 'Slides',
      summary: 'Sample slides on commit, abort and simple schedules.',
      document: sampleDocument('Transactions', [
        'A transaction groups changes that should succeed or fail together.',
        'Commit makes the changes durable. Abort removes them.',
        'A schedule can interleave two transactions. Say which interleaving you would reject.',
      ]),
    },
    {
      id: 'db-week-5-notes',
      weekId: 'week-5',
      title: 'Tutorial notes: Commit, abort and a simple schedule',
      kind: 'notes',
      kindLabel: 'Notes',
      summary: 'A tutorial that walks through one accepted and one rejected schedule.',
      document: sampleDocument('Schedule exercise', [
        'Two transactions each update a different account and then a shared total.',
        'Write one interleaving that keeps the total correct.',
        'Write one interleaving that loses an update.',
      ]),
    },
  ],
  assessments: [
    {
      id: 'design-report',
      title: 'Database design report',
      summary:
        'A sample report on a small schema. The brief, deadline, rubric and hand-in notes are on this page.',
      format: 'online',
      formatLabel: 'Online hand-in',
      status: 'Not submitted — demo state',
      currentDeadline: {
        dateLabel: 'Monday 11 January 2027',
        timeLabel: '16:00',
        timezoneLabel: ukTime,
      },
      requirements: [
        'Describe a small set of entities and their relationships.',
        'Give a relational schema with keys.',
        'Explain one design choice in a short paragraph.',
      ],
      rubric: [
        {
          criterion: 'Schema',
          description: 'The entities, relationships and keys are explicit.',
          marks: '40',
        },
        {
          criterion: 'Explanation',
          description: 'One design choice is explained in terms of the data, not only the diagram.',
          marks: '35',
        },
        {
          criterion: 'Clarity',
          description: 'A reader can follow the report without asking for a missing figure.',
          marks: '25',
        },
      ],
      marksTotal: '100',
      deliveryHeading: 'Online hand-in',
      deliverySteps: [
        'Prepare the report outside this prototype.',
        'This prototype does not collect files or change a submission record.',
        'Use the requirements and rubric on this page as the sample reference.',
      ],
      showOnDashboard: true,
    },
    {
      id: 'sql-lab-check',
      title: 'SQL lab check',
      summary: 'A short in-person lab check. There is no file to hand in.',
      format: 'in-person',
      formatLabel: 'In person',
      status: 'Not delivered — demo state',
      currentDeadline: {
        dateLabel: 'Wednesday 13 January 2027',
        timeLabel: '15:10',
        timezoneLabel: ukTime,
      },
      requirements: [
        'Answer two SQL questions on the lab machines.',
        'Explain one query aloud if asked.',
        'Attend the lab shown above. Nothing is handed in online.',
      ],
      rubric: [
        {
          criterion: 'Queries',
          description: 'The queries answer the questions that were set.',
          marks: '60',
        },
        {
          criterion: 'Explanation',
          description: 'You can say what one join or filter is doing.',
          marks: '40',
        },
      ],
      marksTotal: '100',
      deliveryHeading: 'In-person delivery',
      deliverySteps: [
        'Go to Appleton Tower, Lab 6.12 (sample room) for 15:10.',
        'Complete the check on the lab machines during the session.',
        'There is no file hand-in for this assessment.',
      ],
      venue: {
        when: 'Wednesday 13 January 2027, 15:10 to 16:00',
        where: 'Appleton Tower, Lab 6.12 (sample room)',
        timezoneLabel: ukTime,
      },
    },
  ],
  announcements: [
    {
      id: 'lab-room',
      title: 'SQL lab check room',
      dateLabel: 'Friday 4 December 2026',
      author: 'Dr Priya Shah',
      role: 'Course organiser',
      category: 'Assessment',
      paragraphs: [
        'The sample SQL lab check is in Appleton Tower, Lab 6.12. The assessment page has the time and what to do in the room.',
        'This announcement is sample text for the prototype.',
      ],
      assessmentId: 'sql-lab-check',
    },
  ],
  extras: [
    {
      id: 'sql-glossary',
      title: 'SQL glossary',
      description:
        'Course-specific terms for this database course. They sit in More Resources so the main sidebar stays the same as in other courses.',
      items: [
        { label: 'Relation', detail: 'A table with a fixed set of columns and a set of rows.' },
        { label: 'Primary key', detail: 'A column, or set of columns, that identifies one row.' },
        { label: 'Join', detail: 'A query that combines rows from two tables using a condition.' },
        {
          label: 'Transaction',
          detail: 'A group of changes that should commit together or abort together.',
        },
      ],
    },
    {
      id: 'support',
      title: 'Course support',
      description: 'Sample contacts for this course. The addresses are not monitored.',
      items: [
        {
          label: 'Dr Priya Shah',
          detail: 'Course questions · priya.shah@example.edu',
          href: 'mailto:priya.shah@example.edu',
        },
        {
          label: 'Owen Brooks',
          detail: 'Lab questions · owen.brooks@example.edu',
          href: 'mailto:owen.brooks@example.edu',
        },
      ],
    },
  ],
};
