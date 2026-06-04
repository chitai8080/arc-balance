import { createViemAdapterFromProvider } from '@circle-fin/adapter-viem-v2'
import type { EIP1193Provider } from 'viem'
import { useCallback, useEffect, useState } from 'react'
import { useAccount, useSwitchChain } from 'wagmi'
import { BalanceDisplay } from './components/BalanceDisplay'
import { DepositForm } from './components/DepositForm'
import { SpendForm } from './components/SpendForm'
import { TransactionLog } from './components/TransactionLog'
import type { StatusLogItem } from './components/TransactionLog'
import { WalletControls } from './components/WalletControls'
import {
  DEFAULT_SOURCE_CHAIN,
  getChainById,
  getChainByKey,
  type UnifiedBalanceChainKey,
} from './config/unifiedBalanceChains'
import {
  attachUnifiedBalanceListeners,
  createAppKit,
} from './lib/appKit'

const normalizeError = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message
  }
  return 'Operation failed. Please try again.'
}

function App() {
  const { connector, isConnected, address, chainId } = useAccount()
  const { switchChainAsync } = useSwitchChain()

  const [walletBalance, setWalletBalance] = useState<string | null>(null)
  const [unifiedBalance, setUnifiedBalance] = useState<string | null>(null)

  const [isDepositing, setIsDepositing] = useState<boolean>(false)
  const [depositError, setDepositError] = useState<string | null>(null)

  const [isSpending, setIsSpending] = useState<boolean>(false)
  const [spendError, setSpendError] = useState<string | null>(null)

  const [isLoadingBalance, setIsLoadingBalance] = useState<boolean>(false)

  const [logs, setLogs] = useState<StatusLogItem[]>([])

  const activeChainInfo = getChainById(chainId) ?? getChainByKey(DEFAULT_SOURCE_CHAIN)

  // Add log entry
  const addLog = useCallback(
    (
      step: string,
      status: 'pending' | 'success' | 'error',
      message: string,
      txHash?: string,
      explorerUrl?: string,
    ) => {
      const logItem: StatusLogItem = {
        id: `${Date.now()}-${Math.random()}`,
        timestamp: new Date(),
        step,
        status,
        message,
        txHash,
        explorerUrl,
      }
      setLogs((prev) => [...prev, logItem])
    },
    [],
  )

  // Initialize App Kit and attach listeners
  useEffect(() => {
    const kit = createAppKit()

    const unsubscribe = attachUnifiedBalanceListeners(kit, (step, payload) => {
      const status = step.endsWith('.failed')
        ? 'error'
        : step.endsWith('.succeeded')
          ? 'success'
          : 'pending'
      const stepLabel = payload.tags?.opName
        ? `${payload.tags.opName[0].toUpperCase()}${payload.tags.opName.slice(1)}`
        : 'Gateway'
      const chainLabel = payload.tags?.chain ? ` on ${payload.tags.chain}` : ''
      const message =
        payload.data?.message ||
        `${stepLabel} ${step.split('.').pop() ?? 'updated'}${chainLabel}`

      addLog(stepLabel, status, message, payload.data?.txHash, payload.data?.explorerUrl)
    })

    return () => {
      unsubscribe()
    }
  }, [addLog])

  // Refresh balance
  const refreshBalance = useCallback(async () => {
    if (!isConnected) {
      return
    }

    setIsLoadingBalance(true)

    try {
      // Get the EIP1193 provider from the connector
      if (!connector) {
        throw new Error('No connector available')
      }

      const provider = await connector.getProvider()

      if (!provider) {
        throw new Error('Unable to get provider from connector')
      }

      const viemAdapter = await createViemAdapterFromProvider({
        provider: provider as EIP1193Provider,
      })

      const kit = createAppKit()
      const balances = await kit.unifiedBalance.getBalances({
        token: 'USDC',
        networkType: 'testnet',
        sources: { adapter: viemAdapter },
      })

      const currentChainBalance =
        balances.breakdown?.[0]?.breakdown?.find((entry) => entry.chain === activeChainInfo.key)
          ?.confirmedBalance ?? '0.00'

      setWalletBalance(currentChainBalance)
      setUnifiedBalance(balances.totalConfirmedBalance ?? '0.00')

      addLog('Balance', 'success', `Refreshed balance for ${activeChainInfo.name}`)
    } catch (error) {
      const message = normalizeError(error)
      addLog('Balance', 'error', `Failed to refresh balance: ${message}`)
      console.error('Error refreshing balance:', error)
    } finally {
      setIsLoadingBalance(false)
    }
  }, [isConnected, connector, activeChainInfo.key, activeChainInfo.name, addLog])

  // Refresh balance on wallet connect
  useEffect(() => {
    if (isConnected) {
      refreshBalance()
    }
  }, [isConnected, refreshBalance])

  // Handle deposit
  const handleDeposit = useCallback(
    async (chain: UnifiedBalanceChainKey, amount: string) => {
      if (!isConnected || !connector || !address) {
        setDepositError('Wallet not connected')
        return
      }

      setIsDepositing(true)
      setDepositError(null)

      try {
        addLog('Deposit', 'pending', `Initiating deposit of ${amount} USDC from ${getChainByKey(chain).name}`)

        // Switch to source chain if needed
        if (chainId !== getChainByKey(chain).id) {
          addLog('Chain Switch', 'pending', `Switching to ${getChainByKey(chain).name}`)
          await switchChainAsync({ chainId: getChainByKey(chain).id })
          addLog('Chain Switch', 'success', `Switched to ${getChainByKey(chain).name}`)
        }

        // Get provider and create adapter
        const provider = await connector.getProvider()
        if (!provider) {
          throw new Error('Unable to get provider')
        }

        const viemAdapter = await createViemAdapterFromProvider({
          provider: provider as EIP1193Provider,
        })

        const kit = createAppKit()

        try {
          const depositResult = await kit.unifiedBalance.deposit({
            from: { adapter: viemAdapter, chain: chain },
            amount: amount,
            token: 'USDC',
          })

          addLog(
            'Deposit',
            'success',
            `Successfully deposited ${amount} USDC from ${getChainByKey(chain).name}`,
            depositResult.txHash,
            depositResult.explorerUrl,
          )

          console.log('Deposit result:', depositResult)

          // Refresh balance after successful deposit
          setTimeout(() => {
            refreshBalance()
          }, 2000)
        } catch (depositErr) {
          const message = normalizeError(depositErr)
          addLog('Deposit', 'error', `Deposit failed: ${message}`)
          throw depositErr
        }
      } catch (error) {
        const message = normalizeError(error)
        setDepositError(message)
        console.error('Error during deposit:', error)
      } finally {
        setIsDepositing(false)
      }
    },
    [isConnected, connector, address, chainId, addLog, switchChainAsync, refreshBalance],
  )

  // Handle spend
  const handleSpend = useCallback(
    async (destChainKey: UnifiedBalanceChainKey, recipient: string, amount: string) => {
      if (!isConnected || !connector || !address) {
        setSpendError('Wallet not connected')
        return
      }

      setIsSpending(true)
      setSpendError(null)

      try {
        const destChainInfo = getChainByKey(destChainKey)
        addLog('Spend', 'pending', `Initiating spend of ${amount} USDC to ${destChainInfo.name}`)

        // Switch to destination chain
        if (chainId !== destChainInfo.id) {
          addLog('Chain Switch', 'pending', `Switching to ${destChainInfo.name}`)
          await switchChainAsync({ chainId: destChainInfo.id })
          addLog('Chain Switch', 'success', `Switched to ${destChainInfo.name}`)
        }

        // Get provider and create adapter
        const provider = await connector.getProvider()
        if (!provider) {
          throw new Error('Unable to get provider')
        }

        const viemAdapter = await createViemAdapterFromProvider({
          provider: provider as EIP1193Provider,
        })

        const kit = createAppKit()

        addLog('Spend', 'pending', 'Processing spend operation...')

        try {
          const spendResult = await kit.unifiedBalance.spend({
            amount: amount,
            from: { adapter: viemAdapter },
            to: {
              adapter: viemAdapter,
              chain: destChainKey,
              recipientAddress: recipient,
            },
          })

          addLog(
            'Spend',
            'success',
            `Successfully spent ${amount} USDC to ${recipient} on ${destChainInfo.name}`,
            spendResult.txHash,
            spendResult.explorerUrl,
          )

          console.log('Spend result:', spendResult)

          // Refresh balance after successful spend
          setTimeout(() => {
            refreshBalance()
          }, 2000)
        } catch (spendErr) {
          const message = normalizeError(spendErr)
          addLog('Spend', 'error', `Spend failed: ${message}`)
          throw spendErr
        }
      } catch (error) {
        const message = normalizeError(error)
        setSpendError(message)
        console.error('Error during spend:', error)
      } finally {
        setIsSpending(false)
      }
    },
    [isConnected, connector, address, chainId, addLog, switchChainAsync, refreshBalance],
  )

  // Handle connect wallet
  const handleConnectWallet = useCallback(async () => {
    try {
      if (connector && connector.connect) {
        await connector.connect()
      }
    } catch (error) {
      console.error('Error connecting wallet:', error)
    }
  }, [connector])

  // Handle disconnect wallet
  const handleDisconnectWallet = useCallback(async () => {
    try {
      if (connector && connector.disconnect) {
        await connector.disconnect()
      }
    } catch (error) {
      console.error('Error disconnecting wallet:', error)
    }
  }, [connector])

  return (
    <div className="app">
      <header className="app-header">
        <h1>Arc Unified Balance</h1>
        <p>Single balance across multiple blockchains</p>
      </header>

      <main className="app-main">
        <WalletControls
          isConnected={isConnected}
          isConnecting={false}
          onConnect={handleConnectWallet}
          onDisconnect={handleDisconnectWallet}
          connectedAddress={address}
        />

        {isConnected && (
          <>
            <BalanceDisplay
              sourceChain={activeChainInfo.name}
              walletBalance={walletBalance}
              unifiedBalance={unifiedBalance}
              isLoading={isLoadingBalance}
              onRefresh={refreshBalance}
            />

            <div className="forms-container">
              <DepositForm
                isLoading={isDepositing}
                error={depositError}
                onSubmit={handleDeposit}
              />
              <SpendForm
                isLoading={isSpending}
                error={spendError}
                onSubmit={handleSpend}
              />
            </div>

            <TransactionLog logs={logs} isLoading={isDepositing || isSpending} />
          </>
        )}

        {!isConnected && (
          <div className="not-connected">
            <div className="not-connected-card">
              <h2>Connect Your Wallet</h2>
              <p>
                To use Arc Unified Balance, please connect your Web3 wallet using the button above.
              </p>
              <ul className="feature-list">
                <li>✓ Deposit USDC from multiple chains</li>
                <li>✓ Spend on any supported blockchain</li>
                <li>✓ Track all transactions in real-time</li>
              </ul>
            </div>
          </div>
        )}
      </main>

      <style>{`
        .app {
          min-height: 100vh;
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
          padding: 2rem 1rem;
        }

        .app-header {
          text-align: center;
          margin-bottom: 3rem;
          color: white;
        }

        .app-header h1 {
          font-size: 2.5rem;
          margin: 0 0 0.5rem 0;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .app-header p {
          font-size: 1.1rem;
          margin: 0;
          color: rgba(255, 255, 255, 0.7);
        }

        .app-main {
          max-width: 900px;
          margin: 0 auto;
        }

        .forms-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          margin: 2rem 0;
        }

        .not-connected {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 400px;
          padding: 2rem;
        }

        .not-connected-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(102, 126, 234, 0.3);
          border-radius: 12px;
          padding: 2rem;
          text-align: center;
          color: white;
          max-width: 500px;
        }

        .not-connected-card h2 {
          margin: 0 0 1rem 0;
          font-size: 1.5rem;
        }

        .not-connected-card p {
          margin: 0 0 1.5rem 0;
          color: rgba(255, 255, 255, 0.7);
        }

        .feature-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          color: rgba(255, 255, 255, 0.8);
        }

        .feature-list li {
          text-align: left;
        }

        @media (max-width: 768px) {
          .app {
            padding: 1rem;
          }

          .app-header {
            margin-bottom: 2rem;
          }

          .app-header h1 {
            font-size: 1.8rem;
          }

          .app-header p {
            font-size: 1rem;
          }

          .forms-container {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .not-connected-card {
            padding: 1.5rem;
          }
        }
      `}</style>
    </div>
  )
}

export default App
