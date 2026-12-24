import { createElement } from 'react';
import { CalendarClock, Download, ExternalLink, FileText, NotebookPen, Video } from 'lucide-react';
import { documents } from '../data/documents';
import { assetUrl } from '../utils/assetUrl';
import Section from './Section';
import styles from './Documents.module.css';

// Dates are stored as 'YYYY-MM-DD'; parse them as local dates to avoid timezone shifts.
const formatDate = (isoDate) =>
  new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

// e.g. 'documents/report.pdf' -> 'PDF'
const fileType = (file) => file.split('.').pop().toUpperCase();
const isVideo = (doc) => doc.file && fileType(doc.file) === 'MP4';

function DocumentActions({ doc }) {
  if (doc.file) {
    const href = assetUrl(doc.file);
    const ViewIcon = isVideo(doc) ? Video : FileText;
    return (
      <div className={styles.actions}>
        <a
          className="button button-primary"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${doc.title} (opens in a new tab)`}
        >
          <ViewIcon size={16} aria-hidden="true" />
          View
        </a>
        <a className="button" href={href} download aria-label={`Download ${doc.title}`}>
          <Download size={16} aria-hidden="true" />
          Download
        </a>
      </div>
    );
  }

  if (doc.url) {
    const label = doc.source ? `Open in ${doc.source}` : 'View';
    return (
      <div className={styles.actions}>
        <a
          className="button button-primary"
          href={doc.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label}: ${doc.title} (opens in a new tab)`}
        >
          {label}
          <ExternalLink size={16} aria-hidden="true" />
        </a>
      </div>
    );
  }

  return null;
}

// The grey line under the title, e.g. 'PDF · 158 KB' or 'Notion page'.
const getDetails = (doc) => {
  if (doc.file) return [fileType(doc.file), doc.size].filter(Boolean).join(' · ');
  return doc.source ? `${doc.source} page` : null;
};

const getIcon = (doc) => {
  if (isVideo(doc)) return Video;
  return doc.source === 'Notion' ? NotebookPen : FileText;
};

function DocumentItem({ doc }) {
  const isAvailable = doc.status === 'available';
  const details = getDetails(doc);

  return (
    <li className={isAvailable ? styles.card : `${styles.card} ${styles.upcoming}`}>
      {createElement(getIcon(doc), { className: styles.icon, size: 24, 'aria-hidden': true })}
      <h3 className={styles.title}>{doc.title}</h3>
      {isAvailable && details && <p className={styles.details}>{details}</p>}
      {!isAvailable && (
        <p className={styles.details}>
          <span className="badge badge-neutral">Upcoming</span>
          {doc.dueDate && (
            <span className={styles.date}>
              <CalendarClock size={15} aria-hidden="true" />
              Due <time dateTime={doc.dueDate}>{formatDate(doc.dueDate)}</time>
            </span>
          )}
        </p>
      )}
      {doc.description && <p className={styles.description}>{doc.description}</p>}
      {isAvailable && <DocumentActions doc={doc} />}
    </li>
  );
}

function Documents() {
  return (
    <Section id="documents" title="Project Documents">
      {documents.length === 0 ? (
        <p className={styles.empty}>
          No deliverables have been listed yet. Course reports, forms, and presentations will
          appear here as the project progresses.
        </p>
      ) : (
        <ul role="list" className={styles.grid}>
          {documents.map((doc) => (
            <DocumentItem key={doc.title} doc={doc} />
          ))}
        </ul>
      )}
    </Section>
  );
}

export default Documents;
