interface BalanceDisplayProps {
  sourceChain: string
  walletBalance: string | null
  unifiedBalance: string | null
  isLoading: boolean
  onRefresh: () => void
}

export function BalanceDisplay({
  sourceChain,
  walletBalance,
  unifiedBalance,
  isLoading,
  onRefresh,
}: BalanceDisplayProps) {
  return (
    <div className="balance-display">
      <div className="balance-card">
        <h3>Wallet Balance</h3>
        <div className="balance-content">
          <div className="balance-info">
            <span className="chain-label">{sourceChain}</span>
            <div className="balance-amount">
              {isLoading ? (
                <span className="loading">Loading...</span>
              ) : walletBalance ? (
                <>
                  <span className="amount">{walletBalance}</span>
                  <span className="currency">USDC</span>
                </>
              ) : (
                <span className="no-balance">--</span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="balance-card unified">
        <h3>Unified Balance</h3>
        <div className="balance-content">
          <div className="balance-info">
            <span className="chain-label">Cross-chain</span>
            <div className="balance-amount">
              {unifiedBalance ? (
                <>
                  <span className="amount">{unifiedBalance}</span>
                  <span className="currency">USDC</span>
                </>
              ) : (
                <span className="no-balance">Not Available</span>
              )}
            </div>
            <p className="note">
              {unifiedBalance
                ? 'Available across all chains'
                : 'Unified Balance querying not yet supported in current SDK version'}
            </p>
          </div>
        </div>
      </div>

      <button onClick={onRefresh} disabled={isLoading} className="btn-refresh">
        {isLoading ? 'Refreshing...' : 'Refresh Balance'}
      </button>

      <style>{`
        .balance-display {
          margin: 2rem 0;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .balance-card {
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          border-radius: 12px;
          padding: 1.5rem;
          color: white;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .balance-card.unified {
          background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
        }

        .balance-card h3 {
          margin: 0 0 1rem 0;
          font-size: 1.1rem;
          opacity: 0.95;
        }

        .balance-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .balance-info {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.5rem;
        }

        .chain-label {
          font-size: 0.85rem;
          opacity: 0.9;
          font-weight: 500;
        }

        .balance-amount {
          display: flex;
          align-items: baseline;
          gap: 0.5rem;
        }

        .amount {
          font-size: 2rem;
          font-weight: 700;
        }

        .currency {
          font-size: 1rem;
          opacity: 0.9;
        }

        .no-balance {
          font-size: 1rem;
          opacity: 0.8;
        }

        .loading {
          font-size: 0.95rem;
          opacity: 0.85;
        }

        .note {
          margin: 0.5rem 0 0 0;
          font-size: 0.75rem;
          opacity: 0.85;
          max-width: 300px;
        }

        .btn-refresh {
          align-self: flex-start;
          background-color: rgba(255, 255, 255, 0.2);
          border: 1px solid white;
          color: white;
          padding: 0.6rem 1.5rem;
          font-size: 0.9rem;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 500;
        }

        .btn-refresh:hover:not(:disabled) {
          background-color: white;
          color: #f5576c;
        }

        .btn-refresh:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        @media (max-width: 768px) {
          .balance-amount {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.25rem;
          }

          .amount {
            font-size: 1.5rem;
          }

          .balance-card {
            padding: 1.25rem;
          }
        }
      `}</style>
    </div>
  )
}
