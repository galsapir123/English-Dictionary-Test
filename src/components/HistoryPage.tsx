import type { HistoryItem } from '../types';

// Props: we receive the list of searches done so far
interface HistoryProps {
  history: HistoryItem[];
}

export default function History({ history }: HistoryProps) {

  // Helper function to format a Date object into a readable string
  const formatDate = (date: Date): string => {
    // Create the date from stored value (it may be a plain object after state updates)
    const d = new Date(date);
    return d.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Search History</h1>

      {/* Show a friendly message if no searches have been made yet */}
      {history.length === 0 ? (
        <div className="empty-history">
          <strong>No searches yet</strong>
          <p>Words you look up on the Home page will appear here.</p>
        </div>
      ) : (
        /* Table showing every search that was made */
        <div className="history-table-wrapper">
          <table className="history-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Date & Time</th>
                <th>Word Searched</th>
              </tr>
            </thead>
            <tbody>
              {/* Show most recent searches first by reversing the array */}
              {[...history].reverse().map((item, index) => (
                <tr key={index}>
                  <td>{history.length - index}</td>
                  <td>{formatDate(item.timestamp)}</td>
                  <td><strong>{item.word}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
