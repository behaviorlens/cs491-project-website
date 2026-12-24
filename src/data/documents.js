// Course deliverables, listed per semester in course schedule order.
//
// Fields:
//   title          Official deliverable name (required)
//   semester       'CS491' or 'CS492' (required)
//   status         'upcoming' or 'available' (required)
//   category       e.g. 'Report', 'Form', 'Presentation'
//   dueDate        'YYYY-MM-DD', shown for upcoming items
//   submittedDate  'YYYY-MM-DD', shown for available items
//   file           Path in public/ without a leading slash, e.g. 'documents/analysis-report.pdf'
//   size           File size shown on the card, e.g. '158 KB' (add the length for videos)
//   url            External URL, used instead of `file`
//   source         Where `url` points, e.g. 'Notion', shown on the card and its button
//   description    Short description
//
// To publish a deliverable: put the PDF in public/documents/, then set its
// status to 'available' and fill in `file` (and optionally `size` and `submittedDate`).
//
// Example entries:
//   {
//     title: 'Official Deliverable Name',
//     semester: 'CS491',
//     category: 'Report',
//     status: 'upcoming',
//     dueDate: '2026-11-20',
//   },
//   {
//     title: 'Official Deliverable Name',
//     semester: 'CS491',
//     category: 'Report',
//     status: 'available',
//     submittedDate: '2026-11-20',
//     file: 'documents/official-deliverable-name.pdf',
//   },
export const documents = [
  {
    title: 'Project Information Form',
    semester: 'CS491',
    category: 'Form',
    status: 'available',
    file: 'documents/project-information-form.pdf',
    size: '158 KB',
  },
  {
    title: 'Assessment of Innovation Form',
    semester: 'CS491',
    category: 'Form',
    status: 'available',
    submittedDate: '2026-10-21',
    file: 'documents/assessment-of-innovation-form.pdf',
    size: '866 KB',
  },
  {
    title: 'Project Specification Document',
    semester: 'CS491',
    category: 'Report',
    status: 'available',
    file: 'documents/project-specification-document.pdf',
    size: '997 KB',
  },
  {
    title: 'Analysis and Requirement Report',
    semester: 'CS491',
    category: 'Report',
    status: 'available',
    file: 'documents/analysis-and-requirement-report.pdf',
    size: '3.3 MB',
  },
  {
    title: 'Project Presentation',
    semester: 'CS491',
    category: 'Presentation',
    status: 'available',
    file: 'documents/project-presentation.pdf',
    size: '13 MB',
  },
  {
    title: 'Product Overview Video',
    semester: 'CS491',
    category: 'Video',
    status: 'available',
    file: 'documents/product-overview-video.mp4',
    size: '22 MB · 2 min',
  },
  {
    title: 'Project Logbook',
    semester: 'CS491',
    category: 'Logbook',
    status: 'available',
    url: 'https://app.notion.com/p/CS491-Logbook-BehaviorLens-43ddd0e5e13d81d3b788f04271a199aa',
    source: 'Notion',
  },
];
