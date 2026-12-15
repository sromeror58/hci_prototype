import { sampleDocument } from './sampleDocument';
import type { Course } from './types';

const ukTime = 'UK time (GMT)';

export const distributedSystemsCourse: Course = {
  id: 'distributed-systems',
  code: 'DS',
  name: 'Distributed Systems',
  term: 'Semester 1, 2026/27 · Sample',
  summary:
    'How distributed systems handle time, replication, consistency and failure, using sample files.',
  description:
    'The workspace collects the sample distributed systems modules and assessments in the same course layout used by every subject. Staff names and rooms are illustrative.',
  staff: [
    {
      id: 'markov',
      name: 'Dr Elena Markov',
      role: 'Course organiser',
      email: 'elena.markov@example.edu',
    },
    {
      id: 'adeyemi',
      name: 'Chris Adeyemi',
      role: 'Teaching assistant',
      email: 'chris.adeyemi@example.edu',
    },
  ],
  officeHours: [
    {
      id: 'markov-hours',
      who: 'Dr Elena Markov',
      when: 'Mondays, 14:00 to 15:00',
      where: 'Informatics Forum 2.21 (sample room)',
    },
    {
      id: 'adeyemi-hours',
      who: 'Chris Adeyemi',
      when: 'Wednesdays, 11:00 to 12:00',
      where: 'Appleton Tower 2.14 (sample room)',
    },
  ],
  schedule: [
    {
      id: 'ds-lecture-wed',
      kind: 'Lecture',
      when: 'Wednesdays, 10:00 to 10:50',
      where: 'Appleton Tower, Lecture Theatre C (sample)',
    },
    {
      id: 'ds-lecture-fri',
      kind: 'Lecture',
      when: 'Fridays, 10:00 to 10:50',
      where: 'Appleton Tower, Lecture Theatre C (sample)',
    },
    {
      id: 'ds-tutorial',
      kind: 'Tutorial',
      when: 'Thursdays, 16:10 to 17:00',
      where: 'Informatics Forum, Room 1.33 (sample)',
    },
  ],
  weeks: [
    {
      id: 'week-1',
      label: 'Week 1',
      topic: 'System models and failure',
      summary: 'What is shared across machines, and what can fail independently.',
    },
    {
      id: 'week-2',
      label: 'Week 2',
      topic: 'Time and ordering',
      summary: 'Why clocks disagree, and how happens-before orders events.',
    },
    {
      id: 'week-3',
      label: 'Week 3',
      topic: 'Replication',
      summary: 'Keeping a copy, and a primary-backup walkthrough.',
    },
    {
      id: 'week-4',
      label: 'Week 4',
      topic: 'Consistency models',
      summary: 'What a read is allowed to return, plus a sample reading record.',
    },
    {
      id: 'week-5',
      label: 'Week 5',
      topic: 'Fault tolerance',
      summary: 'Planning for a node that stops, and a short failure scenario.',
    },
  ],
  resources: [
    {
      id: 'ds-week-1-slides',
      weekId: 'week-1',
      title: 'Lecture slides: System models and failure',
      kind: 'slides',
      kindLabel: 'Slides',
      summary: 'Sample slides on processes, messages and independent failure.',
      document: sampleDocument('System models', [
        'A distributed system is processes that communicate by messages.',
        'A process can stop while others continue.',
        'Say which failures the sample model includes, and which it ignores.',
      ]),
    },
    {
      id: 'ds-week-1-notes',
      weekId: 'week-1',
      title: 'Course notes: Terms used in this sample course',
      kind: 'notes',
      kindLabel: 'Notes',
      summary: 'A short list of terms before the later weeks.',
      document: sampleDocument('Terms', [
        'Node: one process in the sample system.',
        'Message: a request or a reply sent between nodes.',
        'Failure: a node that stops responding. The notes do not cover malice.',
      ]),
    },
    {
      id: 'ds-week-2-slides',
      weekId: 'week-2',
      title: 'Lecture slides: Time and ordering',
      kind: 'slides',
      kindLabel: 'Slides',
      summary: 'Sample slides on clocks and happens-before.',
      document: sampleDocument('Ordering events', [
        'Two machines do not share one perfect clock.',
        'Happens-before orders events that can affect each other.',
        'Concurrent events have no happens-before relation either way.',
      ]),
    },
    {
      id: 'ds-week-2-notes',
      weekId: 'week-2',
      title: 'Tutorial notes: Happens-before examples',
      kind: 'notes',
      kindLabel: 'Notes',
      summary: 'Three short event diagrams for the tutorial.',
      document: sampleDocument('Examples', [
        'A send happens-before the matching receive.',
        'Events on one process are ordered by the process.',
        'Mark one pair of events that are concurrent.',
      ]),
    },
    {
      id: 'ds-week-3-slides',
      weekId: 'week-3',
      title: 'Lecture slides: Replication',
      kind: 'slides',
      kindLabel: 'Slides',
      summary: 'Sample slides on why a service keeps more than one copy.',
      document: sampleDocument('Replication', [
        'A copy lets the service continue when one node stops.',
        'Copies can disagree until an update arrives.',
        'Primary-backup is one way to decide which copy accepts writes.',
      ]),
    },
    {
      id: 'ds-week-3-notes',
      weekId: 'week-3',
      title: 'Tutorial notes: Primary-backup walkthrough',
      kind: 'notes',
      kindLabel: 'Notes',
      summary: 'A step-by-step sample of one write and one failure.',
      document: sampleDocument('Walkthrough', [
        'The client sends a write to the primary.',
        'The primary sends the update to the backup before replying.',
        'Say what the client should do if the primary stops after the backup has the update.',
      ]),
    },
    {
      id: 'ds-week-4-slides',
      weekId: 'week-4',
      title: 'Lecture slides: Consistency models',
      kind: 'slides',
      kindLabel: 'Slides',
      summary: 'Sample slides on what a read may return after a write.',
      document: sampleDocument('Consistency', [
        'A consistency model is a promise about reads and writes.',
        'Stronger promises can cost more messages or more waiting.',
        'Name the promise before comparing two designs.',
      ]),
    },
    {
      id: 'ds-week-4-reading',
      weekId: 'week-4',
      title: 'Designing Data-Intensive Applications',
      kind: 'reading',
      kindLabel: 'Reading',
      summary: 'A sample reading record for the consistency week. The library view is simulated.',
      external: {
        authors: 'Martin Kleppmann',
        resourceType: 'Book',
        citation:
          'Illustrative reference for replication and consistency trade-offs. This is not a live library holding.',
        whyUsed:
          'Week 4 lists this book as a sample reading on replication and consistency. The catalogue record keeps the title visible outside the course page.',
        destination: 'University Library — simulated',
      },
    },
    {
      id: 'ds-week-5-slides',
      weekId: 'week-5',
      title: 'Lecture slides: Fault tolerance',
      kind: 'slides',
      kindLabel: 'Slides',
      summary: 'Sample slides on continuing after a node stops.',
      document: sampleDocument('Fault tolerance', [
        'Decide which faults the design claims to handle.',
        'A retry can duplicate a request unless the operation is safe to repeat.',
        'Write down what the client observes while a node is down.',
      ]),
    },
    {
      id: 'ds-week-5-worksheet',
      weekId: 'week-5',
      title: 'Worksheet: Reading a failure scenario',
      kind: 'worksheet',
      kindLabel: 'Worksheet',
      summary: 'A sample scenario in which a backup has to take over.',
      document: sampleDocument('Scenario', [
        'The primary stops after sending an update to one of two backups.',
        'Say which copy a new primary should trust, and why.',
        'State one thing the scenario does not tell you.',
      ]),
    },
  ],
  assessments: [
    {
      id: 'consistency-essay',
      title: 'Consistency trade-offs essay',
      summary:
        'A sample essay comparing two consistency choices. The brief, deadline and rubric are on this page.',
      format: 'online',
      formatLabel: 'Online hand-in',
      status: 'Not submitted — demo state',
      currentDeadline: {
        dateLabel: 'Friday 15 January 2027',
        timeLabel: '16:00',
        timezoneLabel: ukTime,
      },
      requirements: [
        'Describe two consistency choices for a replicated service.',
        'Give one situation in which each choice is a poor fit.',
        'Keep the comparison inside four pages.',
      ],
      rubric: [
        {
          criterion: 'Accuracy',
          description: 'The two choices are described without mixing their promises.',
          marks: '40',
        },
        {
          criterion: 'Comparison',
          description: 'Each choice is tied to a concrete situation.',
          marks: '40',
        },
        {
          criterion: 'Structure',
          description: 'The essay has a clear comparison and a conclusion.',
          marks: '20',
        },
      ],
      marksTotal: '100',
      deliveryHeading: 'Online hand-in',
      deliverySteps: [
        'Prepare the essay outside this prototype.',
        'This prototype does not collect files or change a submission record.',
        'Use the requirements and rubric on this page as the sample reference.',
      ],
      showOnDashboard: true,
    },
    {
      id: 'system-demo',
      title: 'System demo',
      summary: 'A short in-person demo of a failure case. There is no file to hand in.',
      format: 'in-person',
      formatLabel: 'In person',
      status: 'Not delivered — demo state',
      currentDeadline: {
        dateLabel: 'Thursday 21 January 2027',
        timeLabel: '11:00',
        timezoneLabel: ukTime,
      },
      requirements: [
        'Show one failure case from your sample system.',
        'Explain what the client observes.',
        'Attend the room shown above. Nothing is handed in online.',
      ],
      rubric: [
        {
          criterion: 'Demo',
          description: 'The failure case is visible in the time allowed.',
          marks: '50',
        },
        {
          criterion: 'Explanation',
          description: 'You can say what the client observes and why.',
          marks: '50',
        },
      ],
      marksTotal: '100',
      deliveryHeading: 'In-person delivery',
      deliverySteps: [
        'Go to Informatics Forum, Room 1.33 (sample room) for 11:00.',
        'Show one failure case in the room.',
        'There is no file hand-in for this assessment.',
      ],
      venue: {
        when: 'Thursday 21 January 2027, 11:00 to 11:15',
        where: 'Informatics Forum, Room 1.33 (sample room)',
        timezoneLabel: ukTime,
      },
    },
  ],
  announcements: [
    {
      id: 'consistency-reading',
      title: 'Week 4 reading is listed',
      dateLabel: 'Tuesday 1 December 2026',
      author: 'Dr Elena Markov',
      role: 'Course organiser',
      category: 'Materials',
      paragraphs: [
        'The Week 4 consistency reading has a sample library record. Open it from Lecture Materials so the book title stays with the link.',
        'This announcement is sample text for the prototype.',
      ],
      resourceId: 'ds-week-4-reading',
    },
  ],
  extras: [
    {
      id: 'consistency-glossary',
      title: 'Consistency glossary',
      description:
        'Terms for this course only. They live under More Resources so Distributed Systems keeps the same sidebar as the other courses.',
      items: [
        {
          label: 'Consistency model',
          detail: 'A promise about which values a read can return after writes.',
        },
        {
          label: 'Replication',
          detail: 'Keeping more than one copy of the same data on different nodes.',
        },
        {
          label: 'Partition',
          detail: 'A break that stops some nodes from exchanging messages.',
        },
      ],
    },
    {
      id: 'support',
      title: 'Course support',
      description: 'Sample contacts for this course. The addresses are not monitored.',
      items: [
        {
          label: 'Dr Elena Markov',
          detail: 'Course questions · elena.markov@example.edu',
          href: 'mailto:elena.markov@example.edu',
        },
        {
          label: 'Chris Adeyemi',
          detail: 'Tutorial questions · chris.adeyemi@example.edu',
          href: 'mailto:chris.adeyemi@example.edu',
        },
      ],
    },
  ],
};
