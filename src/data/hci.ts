import { sampleDocument } from './sampleDocument';
import type { Course } from './types';

const ukTime = 'UK time (GMT)';

export const hciCourse: Course = {
  id: 'hci',
  code: 'HCI',
  name: 'Human-Computer Interaction',
  term: 'Semester 1, 2026/27 · Sample',
  summary:
    'How people use interactive systems, and how to study, prototype and evaluate those systems.',
  description:
    'The workspace collects the course description, teaching times, weekly files, assessments and extra materials in one place. Names, rooms and dates in this course are sample data for the prototype. They are not the live Human-Computer Interaction course at the University of Edinburgh.',
  staff: [
    {
      id: 'ellis',
      name: 'Dr Morgan Ellis',
      role: 'Course organiser',
      email: 'morgan.ellis@example.edu',
    },
    {
      id: 'khan',
      name: 'Samira Khan',
      role: 'Teaching assistant',
      email: 'samira.khan@example.edu',
    },
  ],
  officeHours: [
    {
      id: 'ellis-hours',
      who: 'Dr Morgan Ellis',
      when: 'Tuesdays, 11:00 to 12:00',
      where: 'Appleton Tower 4.12 (sample room)',
    },
    {
      id: 'khan-hours',
      who: 'Samira Khan',
      when: 'Thursdays, 15:00 to 16:00',
      where: 'Informatics Forum 1.15 (sample room)',
    },
  ],
  schedule: [
    {
      id: 'hci-lecture-mon',
      kind: 'Lecture',
      when: 'Mondays, 10:00 to 10:50',
      where: 'Appleton Tower, Lecture Theatre A (sample)',
    },
    {
      id: 'hci-lecture-thu',
      kind: 'Lecture',
      when: 'Thursdays, 10:00 to 10:50',
      where: 'Appleton Tower, Lecture Theatre A (sample)',
    },
    {
      id: 'hci-tutorial',
      kind: 'Tutorial',
      when: 'Fridays, 14:10 to 15:00',
      where: 'Appleton Tower, Room 5.02 (sample)',
    },
  ],
  weeks: [
    {
      id: 'week-1',
      label: 'Week 1',
      topic: 'What human-computer interaction studies',
      summary: 'An orientation to the course and the questions HCI asks about interactive systems.',
    },
    {
      id: 'week-2',
      label: 'Week 2',
      topic: 'Studying how people use systems',
      summary: 'Interviews, observation and task analysis, plus a short planning exercise.',
    },
    {
      id: 'week-3',
      label: 'Week 3',
      topic: 'Scenarios and requirements',
      summary: 'How a scenario can make a design problem concrete before prototyping.',
    },
    {
      id: 'week-4',
      label: 'Week 4',
      topic: 'Prototyping and user-centred design',
      summary: 'Lecture slides, a paper-prototyping exercise, and the sample library reading.',
    },
    {
      id: 'week-5',
      label: 'Week 5',
      topic: 'Evaluation',
      summary: 'Ways to study a prototype, and a worksheet for planning a small evaluation.',
    },
  ],
  resources: [
    {
      id: 'hci-week-1-slides',
      weekId: 'week-1',
      title: 'Lecture slides: What human-computer interaction studies',
      kind: 'slides',
      kindLabel: 'Slides',
      summary: 'Sample slides introducing the kinds of questions this course asks.',
      document: sampleDocument('What this course looks at', [
        'People, the activity they are trying to complete, and the system they use.',
        'Why a label can send someone to the wrong file even when the file exists.',
        'The difference between a course layout and the content stored inside it.',
      ]),
    },
    {
      id: 'hci-week-1-notes',
      weekId: 'week-1',
      title: 'Course notes: Finding files in the workspace',
      kind: 'notes',
      kindLabel: 'Notes',
      summary: 'A short orientation to the five sections in the course sidebar.',
      document: sampleDocument('Where items live in this workspace', [
        'Overview holds the description, staff, teaching times and office hours.',
        'Lecture Materials groups files by week, with the topic in the week name.',
        'Assignments keeps the brief, current deadline, rubric and delivery method together.',
      ]),
    },
    {
      id: 'hci-week-2-slides',
      weekId: 'week-2',
      title: 'Lecture slides: Interviews, observation and task analysis',
      kind: 'slides',
      kindLabel: 'Slides',
      summary: 'Sample slides on studying a task before changing an interface.',
      document: sampleDocument('Studying a task', [
        'Ask someone to narrate the path they take to a known file.',
        'Note the label they expected, not only the label they eventually opened.',
        'Treat a small set of interviews as exploratory, not as proof that a design works.',
      ]),
    },
    {
      id: 'hci-week-2-notes',
      weekId: 'week-2',
      title: 'Tutorial notes: Planning a short study',
      kind: 'notes',
      kindLabel: 'Notes',
      summary: 'A tutorial brief for planning questions about finding course materials.',
      document: sampleDocument('Tutorial exercise', [
        'Write one task, such as finding the Week 4 lecture slides.',
        'Write the question you would ask after the person finishes or gets stuck.',
        'Decide what you would count as the correct file before the session starts.',
      ]),
    },
    {
      id: 'hci-week-3-slides',
      weekId: 'week-3',
      title: 'Lecture slides: Scenarios and requirements',
      kind: 'slides',
      kindLabel: 'Slides',
      summary: 'Sample slides on turning an observed task into a scenario.',
      document: sampleDocument('From an observation to a requirement', [
        'Name the person, the goal and the information they need to recognise.',
        'Write the requirement as something a screen can support, such as a descriptive file name.',
        'Keep course-specific files inside stable sections rather than inventing a new menu.',
      ]),
    },
    {
      id: 'hci-week-3-notes',
      weekId: 'week-3',
      title: 'Tutorial notes: Writing a scenario',
      kind: 'notes',
      kindLabel: 'Notes',
      summary: 'A short exercise for writing a scenario about a deadline change.',
      document: sampleDocument('Scenario prompt', [
        'A student has seen two different deadlines for the same assessment.',
        'Describe what they need to see in order to know which date is current.',
        'Say where the announcement and the assessment page should meet.',
      ]),
    },
    {
      id: 'hci-week-4-slides',
      weekId: 'week-4',
      title: 'Lecture slides: Prototyping and User-Centred Design',
      kind: 'slides',
      kindLabel: 'Slides',
      summary: 'Sample slides for the Week 4 lecture on prototyping and user-centred design.',
      document: [
        {
          heading: 'Sample preview',
          paragraphs: [
            'These slides stand in for the Week 4 lecture file. They are illustrative text for this prototype, not slides from a live course.',
          ],
        },
        {
          heading: 'Prototyping in a user-centred process',
          bullets: [
            'Start with the question the prototype needs to answer, such as whether a student can find a named lecture file.',
            'Make the smallest artefact that lets someone try that path.',
            'Use what you learn to revise the structure, the labels or the content.',
          ],
        },
        {
          heading: 'Choosing fidelity',
          bullets: [
            'Paper, or a clickable layout, is enough to test navigation and wording.',
            'A higher-fidelity build is useful when the sequence of screens is the thing being studied.',
            'The name of a file should describe the topic, not only the file format.',
          ],
        },
        {
          heading: 'In this week',
          paragraphs: [
            'Week 4 keeps the lecture slides beside the tutorial exercise and the library reading, so each item can be recognised before it is opened.',
          ],
        },
      ],
    },
    {
      id: 'hci-week-4-notes',
      weekId: 'week-4',
      title: 'Tutorial notes: Paper prototyping exercise',
      kind: 'notes',
      kindLabel: 'Notes',
      summary: 'A paper exercise for sketching a course sidebar and a weekly module.',
      document: [
        {
          heading: 'Sample preview',
          paragraphs: [
            'These notes stand in for a tutorial handout. They are not instructions from a live course.',
          ],
        },
        {
          heading: 'Exercise',
          bullets: [
            'Sketch a course sidebar with a stable set of sections.',
            'Add a Week 4 module that names the lecture file by its topic.',
            'Write one question you would ask a classmate who tries to find that file.',
          ],
        },
      ],
    },
    {
      id: 'hci-week-4-reading',
      weekId: 'week-4',
      title: 'Interaction Design: Beyond Human-Computer Interaction',
      kind: 'reading',
      kindLabel: 'Reading',
      summary:
        'A sample textbook record for the Week 4 prototyping reading. The library view is simulated.',
      external: {
        authors: 'Jenny Preece, Helen Sharp and Yvonne Rogers',
        resourceType: 'Book',
        citation:
          'Illustrative chapter reference on design, prototyping and construction. This is not a live library holding.',
        whyUsed:
          'Week 4 lists this book so a student can read a fuller account of prototyping. The record keeps the title visible when the link leaves the course page.',
        destination: 'University Library — simulated',
      },
    },
    {
      id: 'hci-week-5-slides',
      weekId: 'week-5',
      title: 'Lecture slides: Usability evaluation',
      kind: 'slides',
      kindLabel: 'Slides',
      summary: 'Sample slides on planning an evaluation of a prototype.',
      document: sampleDocument('What an evaluation can ask', [
        'Whether someone reaches the file they were asked to find.',
        'Whether they can tell which deadline is the current one.',
        'Whether the title of an external reading is still visible after they leave the course page.',
      ]),
    },
    {
      id: 'hci-week-5-worksheet',
      weekId: 'week-5',
      title: 'Worksheet: Planning a small evaluation',
      kind: 'worksheet',
      kindLabel: 'Worksheet',
      summary: 'A sample worksheet for planning tasks, not a completed study.',
      document: sampleDocument('Planning prompts', [
        'Write the task in one sentence.',
        'Write down what the correct destination is before you watch anyone.',
        'Note that a plan is not the same thing as a result. This prototype has not been evaluated with students.',
      ]),
    },
  ],
  assessments: [
    {
      id: 'coursework-2',
      title: 'Coursework 2: Design Pictorial',
      summary:
        'A sample pictorial assessment. The brief, current deadline, rubric and hand-in instructions are collected on this page.',
      format: 'online',
      formatLabel: 'Online hand-in',
      status: 'Not submitted — demo state',
      currentDeadline: {
        dateLabel: 'Thursday 18 December 2026',
        timeLabel: '16:00',
        timezoneLabel: ukTime,
      },
      previousDeadline: {
        dateLabel: 'Friday 11 December 2026',
        timeLabel: '12:00',
        timezoneLabel: ukTime,
      },
      announcementId: 'cw2-deadline-change',
      requirements: [
        'Describe the navigation problem the design responds to, using the coursework findings as context.',
        'Show the course workspace, the weekly materials, an assessment page and an external-reading preview.',
        'Explain how a student would move through those three tasks.',
        'State what the prototype does not do, including that it has not been evaluated with students.',
      ],
      rubric: [
        {
          criterion: 'Evidence and problem framing',
          description: 'Connects the design to the coursework findings without overclaiming.',
          marks: '25',
        },
        {
          criterion: 'Design rationale',
          description: 'Explains the chosen structure and the main alternative that was set aside.',
          marks: '25',
        },
        {
          criterion: 'Prototype walkthrough',
          description:
            'Shows how a student would find materials, an assessment and an external reading.',
          marks: '30',
        },
        {
          criterion: 'Communication',
          description: 'The pictorial is organised, and the limitations are explicit.',
          marks: '20',
        },
      ],
      marksTotal: '100',
      deliveryHeading: 'Online hand-in',
      deliverySteps: [
        'Check that the current deadline on this page matches the linked announcement.',
        'Prepare the pictorial outside this prototype.',
        'This prototype does not collect files or change a submission record.',
        'Use the requirements and rubric on this page as the single sample reference.',
      ],
      showOnDashboard: true,
    },
    {
      id: 'seminar-presentation',
      title: 'Seminar presentation',
      summary:
        'A short in-person presentation of one design decision. There is no file to hand in.',
      format: 'in-person',
      formatLabel: 'In person',
      status: 'Not delivered — demo state',
      currentDeadline: {
        dateLabel: 'Tuesday 15 December 2026',
        timeLabel: '14:10',
        timezoneLabel: ukTime,
      },
      requirements: [
        'Speak for up to 8 minutes about one navigation decision in your prototype.',
        'Use no more than four slides.',
        'Be ready to answer a short question from the tutor.',
        'Attend the room shown above. Nothing is handed in online.',
      ],
      rubric: [
        {
          criterion: 'Structure',
          description: 'The talk has a clear start, one example and an ending.',
          marks: '30',
        },
        {
          criterion: 'Explanation',
          description: 'You explain one design decision in terms a classmate could follow.',
          marks: '40',
        },
        {
          criterion: 'Timing and delivery',
          description: 'You stay within the slot and can be heard in the room.',
          marks: '30',
        },
      ],
      marksTotal: '100',
      deliveryHeading: 'In-person delivery',
      deliverySteps: [
        'Arrive at Appleton Tower, Room 5.04 (sample room) a few minutes before 14:10.',
        'Speak for up to 8 minutes about one navigation decision.',
        'Use no more than four slides, and bring those slides with you.',
        'There is no file hand-in for this assessment.',
      ],
      venue: {
        when: 'Tuesday 15 December 2026, 14:10 to 14:20',
        where: 'Appleton Tower, Room 5.04 (sample room)',
        timezoneLabel: ukTime,
      },
    },
  ],
  announcements: [
    {
      id: 'cw2-deadline-change',
      title: 'Coursework 2 deadline has changed',
      dateLabel: 'Monday 7 December 2026',
      author: 'Dr Morgan Ellis',
      role: 'Course organiser',
      category: 'Deadline',
      paragraphs: [
        'The Coursework 2 pictorial deadline has changed.',
        'Use the current deadline below and on the assessment page. The previous date is shown only so the change is visible. It is no longer the deadline.',
        'This announcement is sample text for the prototype. It is not an official course message.',
      ],
      assessmentId: 'coursework-2',
      showDeadlineComparison: true,
    },
    {
      id: 'week-4-reading-posted',
      title: 'Week 4 reading is listed',
      dateLabel: 'Monday 30 November 2026',
      author: 'Samira Khan',
      role: 'Teaching assistant',
      category: 'Materials',
      paragraphs: [
        'The Week 4 reading now has a sample library record. The book title stays on the record if you open the simulated catalogue.',
        'This announcement is sample text for the prototype.',
      ],
      resourceId: 'hci-week-4-reading',
    },
  ],
  extras: [
    {
      id: 'glossary',
      title: 'HCI glossary',
      description:
        'Short sample definitions for terms used in the course. A lecturer can add entries here without adding a new sidebar item.',
      items: [
        {
          label: 'Information scent',
          detail: 'Cues, such as a file name, that help someone predict what a link will open.',
        },
        {
          label: 'Prototype',
          detail: 'An early representation of an interface, used to explore or explain a design.',
        },
        {
          label: 'Card sort',
          detail: 'A method in which people group labels to show how they expect information to be organised.',
        },
        {
          label: 'Heuristic',
          detail: 'A rule of thumb for inspecting an interface, such as keeping navigation consistent.',
        },
      ],
    },
    {
      id: 'workshops',
      title: 'Workshop titles',
      description:
        'In a live course, a lecturer could attach a workshop page here. This prototype shows the title and purpose without leaving the course.',
      items: [
        {
          label: 'Paper prototyping studio',
          detail: 'A sample session for sketching a course sidebar and a weekly module.',
        },
        {
          label: 'Critique hour',
          detail: 'A sample session for explaining one labelling decision to a classmate.',
        },
      ],
    },
    {
      id: 'support',
      title: 'Course support',
      description: 'Sample contacts for this course. The addresses are not monitored.',
      items: [
        {
          label: 'Dr Morgan Ellis',
          detail: 'Course questions · morgan.ellis@example.edu',
          href: 'mailto:morgan.ellis@example.edu',
        },
        {
          label: 'Samira Khan',
          detail: 'Tutorial questions · samira.khan@example.edu',
          href: 'mailto:samira.khan@example.edu',
        },
      ],
    },
  ],
};
