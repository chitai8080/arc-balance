interface WalletControlsProps {
  isConnected: boolean
  isConnecting: boolean
  onConnect: () => void
  onDisconnect: () => void
  connectedAddress?: string
}

export function WalletControls({
  isConnected,
  isConnecting,
  onConnect,
  onDisconnect,
  connectedAddress,
}: WalletControlsProps) {
  return (
    <div className="wallet-controls">
      <div className="wallet-card">
        <h2>Wallet Connection</h2>

        {isConnected ? (
          <div className="wallet-info">
            <div className="address-display">
              <span className="label">Connected Address:</span>
              <code className="address">
                {connectedAddress?.slice(0, 6)}...{connectedAddress?.slice(-4)}
              </code>
            </div>
            <button onClick={onDisconnect} className="btn-disconnect">
              Disconnect Wallet
            </button>
          </div>
        ) : (
          <button
            onClick={onConnect}
            disabled={isConnecting}
            className="btn-connect"
          >
            {isConnecting ? 'Connecting...' : 'Connect Wallet'}
          </button>
        )}
      </div>

      <style>{`
        .wallet-controls {
          margin-bottom: 2rem;
        }

        .wallet-card {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 12px;
          padding: 2rem;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .wallet-card h2 {
          margin: 0 0 1.5rem 0;
          font-size: 1.5rem;
          color: white;
        }

        .wallet-info {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          align-items: center;
        }

        .address-display {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
        }

        .address-display .label {
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.9);
        }

        .address {
          font-family: 'Courier New', monospace;
          background: rgba(255, 255, 255, 0.2);
          padding: 0.5rem 1rem;
          border-radius: 6px;
          color: white;
          font-size: 0.95rem;
          word-break: break-all;
        }

        .btn-connect,
        .btn-disconnect {
          background-color: rgba(255, 255, 255, 0.2);
          border: 2px solid white;
          color: white;
          padding: 0.8rem 2rem;
          font-size: 1rem;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 600;
        }

        .btn-connect:hover:not(:disabled),
        .btn-disconnect:hover {
          background-color: white;
          color: #667eea;
          transform: translateY(-2px);
        }

        .btn-connect:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        @media (max-width: 768px) {
          .wallet-card {
            padding: 1.5rem;
          }

          .wallet-card h2 {
            font-size: 1.2rem;
          }

          .address {
            font-size: 0.85rem;
          }
        }
      `}</style>
    </div>
  )
}
