import { useState } from 'react'
import type { UnifiedBalanceChainKey } from '../config/unifiedBalanceChains'
import {
  SUPPORTED_CHAIN_KEYS,
  getChainByKey,
} from '../config/unifiedBalanceChains'

interface SpendFormProps {
  isLoading: boolean
  error: string | null
  onSubmit: (
    destinationChain: UnifiedBalanceChainKey,
    recipientAddress: string,
    amount: string,
  ) => Promise<void>
}

export function SpendForm({ isLoading, error, onSubmit }: SpendFormProps) {
  const [destinationChain, setDestinationChain] = useState<UnifiedBalanceChainKey>('Arc_Testnet')
  const [recipientAddress, setRecipientAddress] = useState<string>('')
  const [amount, setAmount] = useState<string>('1.00')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!recipientAddress || !amount || parseFloat(amount) <= 0) {
      return
    }
    await onSubmit(destinationChain, recipientAddress, amount)
  }

  const isValidAddress = /^0x[a-fA-F0-9]{40}$/.test(recipientAddress)

  return (
    <form onSubmit={handleSubmit} className="spend-form">
      <h3>Spend from Unified Balance</h3>

      <div className="form-group">
        <label htmlFor="dest-chain">Destination Chain</label>
        <select
          id="dest-chain"
          value={destinationChain}
          onChange={(e) => setDestinationChain(e.target.value as UnifiedBalanceChainKey)}
          disabled={isLoading}
          className="form-select"
        >
          {SUPPORTED_CHAIN_KEYS.map((key) => {
            const chain = getChainByKey(key)
            return (
              <option key={key} value={key}>
                {chain.name}
              </option>
            )
          })}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="recipient-address">Recipient Address</label>
        <input
          id="recipient-address"
          type="text"
          value={recipientAddress}
          onChange={(e) => setRecipientAddress(e.target.value)}
          disabled={isLoading}
          placeholder="0x..."
          className="form-input"
        />
        {recipientAddress && !isValidAddress && (
          <span className="validation-hint">Invalid Ethereum address format</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="spend-amount">Amount (USDC)</label>
        <input
          id="spend-amount"
          type="number"
          step="0.01"
          min="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          disabled={isLoading}
          placeholder="1.00"
          className="form-input"
        />
      </div>

      {error && <div className="error-message">{error}</div>}

      <button
        type="submit"
        disabled={isLoading || !isValidAddress}
        className="btn-submit"
      >
        {isLoading ? 'Processing...' : 'Spend'}
      </button>

      <style>{`
        .spend-form {
          background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
          border-radius: 12px;
          padding: 1.5rem;
          color: white;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .spend-form h3 {
          margin: 0 0 1.5rem 0;
          font-size: 1.2rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-group label {
          font-size: 0.9rem;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.95);
        }

        .form-select,
        .form-input {
          padding: 0.75rem;
          border: none;
          border-radius: 6px;
          font-size: 1rem;
          font-family: inherit;
          background-color: rgba(255, 255, 255, 0.9);
          color: #333;
          -webkit-text-fill-color: #333;
        }

        .form-select {
          cursor: pointer;
        }

        .form-select option {
          color: #111;
          background-color: #fff;
        }

        .form-select:focus,
        .form-input:focus {
          outline: none;
          box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);
        }

        .form-select:disabled,
        .form-input:disabled {
          background-color: rgba(255, 255, 255, 0.6);
          cursor: not-allowed;
          opacity: 0.7;
        }

        .validation-hint {
          font-size: 0.8rem;
          color: #ffe0e0;
          margin-top: 0.25rem;
        }

        .error-message {
          background-color: rgba(255, 87, 87, 0.2);
          color: #ffcccc;
          padding: 0.75rem;
          border-radius: 6px;
          font-size: 0.9rem;
          margin-bottom: 1rem;
          border-left: 3px solid #ff5757;
        }

        .btn-submit {
          width: 100%;
          background-color: rgba(255, 255, 255, 0.2);
          border: 2px solid white;
          color: white;
          padding: 0.8rem;
          font-size: 1rem;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 600;
        }

        .btn-submit:hover:not(:disabled) {
          background-color: white;
          color: #fa709a;
          transform: translateY(-2px);
        }

        .btn-submit:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        @media (max-width: 768px) {
          .spend-form {
            padding: 1.25rem;
          }

          .spend-form h3 {
            font-size: 1rem;
          }
        }
      `}</style>
    </form>
  )
}
