export interface StatusLogItem {
  id: string
  timestamp: Date
  step: string
  status: 'pending' | 'success' | 'error'
  message: string
  txHash?: string
  explorerUrl?: string
}

interface TransactionLogProps {
  logs: StatusLogItem[]
  isLoading: boolean
}

export function TransactionLog({ logs, isLoading }: TransactionLogProps) {
  const sortedLogs = [...logs].reverse()

  return (
    <div className="transaction-log">
      <h3>Transaction Status Log</h3>

      {logs.length === 0 ? (
        <div className="empty-state">
          {isLoading ? (
            <div className="spinner"></div>
          ) : (
            <p>No transactions yet. Initiate a Deposit or Spend operation to see logs here.</p>
          )}
        </div>
      ) : (
        <div className="log-container">
          {sortedLogs.map((log) => (
            <div key={log.id} className={`log-entry status-${log.status}`}>
              <div className="log-header">
                <span className={`status-badge status-${log.status}`}>
                  {log.status.charAt(0).toUpperCase() + log.status.slice(1)}
                </span>
                <span className="step-name">{log.step}</span>
                <span className="timestamp">
                  {log.timestamp.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                  })}
                </span>
              </div>
              <div className="log-message">{log.message}</div>
              {log.txHash && (
                <div className="log-detail">
                  <code className="tx-hash">{log.txHash.slice(0, 16)}...{log.txHash.slice(-10)}</code>
                  {log.explorerUrl && (
                    <a href={log.explorerUrl} target="_blank" rel="noopener noreferrer" className="explorer-link">
                      View on Explorer
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <style>{`
        .transaction-log {
          background: #1a1a2e;
          border-radius: 12px;
          padding: 1.5rem;
          color: white;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
          margin-top: 2rem;
        }

        .transaction-log h3 {
          margin: 0 0 1.5rem 0;
          font-size: 1.1rem;
          color: #fff;
        }

        .empty-state {
          text-align: center;
          padding: 2rem 1rem;
          color: rgba(255, 255, 255, 0.6);
        }

        .empty-state p {
          margin: 0;
          font-size: 0.95rem;
        }

        .spinner {
          width: 30px;
          height: 30px;
          border: 3px solid rgba(255, 255, 255, 0.2);
          border-top-color: #667eea;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 1rem;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        .log-container {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          max-height: 400px;
          overflow-y: auto;
        }

        .log-entry {
          background: rgba(255, 255, 255, 0.05);
          border-left: 4px solid #667eea;
          border-radius: 6px;
          padding: 1rem;
          font-size: 0.9rem;
        }

        .log-entry.status-success {
          border-left-color: #10b981;
          background: rgba(16, 185, 129, 0.05);
        }

        .log-entry.status-error {
          border-left-color: #ef4444;
          background: rgba(239, 68, 68, 0.05);
        }

        .log-entry.status-pending {
          border-left-color: #f59e0b;
          background: rgba(245, 158, 11, 0.05);
        }

        .log-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 0.5rem;
          flex-wrap: wrap;
        }

        .status-badge {
          display: inline-flex;
          align-items: center;
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .status-badge.status-success {
          background-color: rgba(16, 185, 129, 0.2);
          color: #6ee7b7;
        }

        .status-badge.status-error {
          background-color: rgba(239, 68, 68, 0.2);
          color: #fca5a5;
        }

        .status-badge.status-pending {
          background-color: rgba(245, 158, 11, 0.2);
          color: #fcd34d;
        }

        .step-name {
          font-weight: 600;
          color: #fff;
          flex: 1;
        }

        .timestamp {
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.5);
          font-family: 'Courier New', monospace;
        }

        .log-message {
          color: rgba(255, 255, 255, 0.8);
          margin-bottom: 0.5rem;
        }

        .log-detail {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-top: 0.5rem;
        }

        .tx-hash {
          background: rgba(255, 255, 255, 0.1);
          padding: 0.4rem 0.8rem;
          border-radius: 4px;
          font-family: 'Courier New', monospace;
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.7);
          flex: 1;
          word-break: break-all;
        }

        .explorer-link {
          color: #667eea;
          text-decoration: none;
          font-size: 0.8rem;
          transition: color 0.3s ease;
          white-space: nowrap;
        }

        .explorer-link:hover {
          color: #7c8eff;
          text-decoration: underline;
        }

        @media (max-width: 768px) {
          .transaction-log {
            padding: 1.25rem;
            margin-top: 1.5rem;
          }

          .log-header {
            gap: 0.5rem;
          }

          .log-detail {
            flex-direction: column;
            gap: 0.5rem;
          }

          .tx-hash {
            width: 100%;
          }

          .explorer-link {
            width: 100%;
            text-align: center;
          }
        }
      `}</style>
    </div>
  )
}
