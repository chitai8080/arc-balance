import { arcTestnet, baseSepolia, sepolia } from 'viem/chains'

export type UnifiedBalanceChainKey = 'Ethereum_Sepolia' | 'Base_Sepolia' | 'Arc_Testnet'

export interface UnifiedBalanceChain {
  key: UnifiedBalanceChainKey
  name: string
  id: number
  viemChain: typeof sepolia | typeof baseSepolia | typeof arcTestnet
}

export const UNIFIED_BALANCE_CHAINS: Record<UnifiedBalanceChainKey, UnifiedBalanceChain> = {
  Ethereum_Sepolia: {
    key: 'Ethereum_Sepolia',
    name: 'Sepolia (Ethereum)',
    id: sepolia.id,
    viemChain: sepolia,
  },
  Base_Sepolia: {
    key: 'Base_Sepolia',
    name: 'Base Sepolia',
    id: baseSepolia.id,
    viemChain: baseSepolia,
  },
  Arc_Testnet: {
    key: 'Arc_Testnet',
    name: 'Arc Testnet',
    id: arcTestnet.id,
    viemChain: arcTestnet,
  },
}

export const SUPPORTED_CHAIN_KEYS = Object.keys(
  UNIFIED_BALANCE_CHAINS,
) as UnifiedBalanceChainKey[]

export const DEFAULT_SOURCE_CHAIN: UnifiedBalanceChainKey = 'Ethereum_Sepolia'
export const DEFAULT_DEST_CHAIN: UnifiedBalanceChainKey = 'Arc_Testnet'

export const getChainByKey = (
  key: UnifiedBalanceChainKey,
): UnifiedBalanceChain => {
  return UNIFIED_BALANCE_CHAINS[key]
}

export const getChainById = (id: number | undefined): UnifiedBalanceChain | undefined => {
  if (!id) {
    return undefined
  }

  return Object.values(UNIFIED_BALANCE_CHAINS).find((chain) => chain.id === id)
}

export const SUPPORTED_WAGMI_CHAINS = [
  sepolia,
  baseSepolia,
  arcTestnet,
] as const
