# Arc Unified Balance Frontend

A simple, single-page frontend for Arc Unified Balance using Circle's App Kit SDK.

## Features

- **Connect/Disconnect Wallet** - Use MetaMask or compatible EIP-1193 wallets
- **Display Balances** - View wallet USDC balance on selected source chain and Unified Balance
- **Deposit into Unified Balance** - Transfer USDC from any supported source chain
- **Spend from Unified Balance** - Send USDC to any supported destination chain
- **Transaction Status Log** - Track deposit/spend operations step-by-step

## Prerequisites

- Node.js 18+ 
- npm or yarn
- MetaMask or other EIP-1193 compatible wallet browser extension
- Test tokens on supported networks (Sepolia, Base Sepolia, Arc Testnet)

## Installation

```bash
npm install
```

## Configuration

Create a `.env.local` file in the project root with the following RPC endpoints (optional; defaults use public RPC):

```env
VITE_SEPOLIA_RPC_URL=https://rpc.sepolia.org
VITE_BASE_SEPOLIA_RPC_URL=https://sepolia.base.org
VITE_ARC_TESTNET_RPC_URL=https://rpc.testnet.arc.io
```

## Running the Project

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173/`

### Build for Production

```bash
npm run build
npm run preview
```

## Supported Networks

- **Sepolia** (Ethereum Testnet)
- **Base Sepolia** (Base Testnet)
- **Arc Testnet** (Arc Native Chain)

## Current Implementation Status

### ✅ Working Features

1. **Wallet Connection** - Connects to MetaMask/injected wallets via wagmi
2. **Balance Display** - Shows USDC balance on selected source chain
3. **Deposit Form** - Initiates deposit with source chain selection and amount input
4. **Spend Form** - Initiates spend with destination chain, recipient address, and amount
5. **Transaction Status Log** - Displays operation steps (deposit: approve → burn → attestation → mint; spend: similar flow)
6. **Auto-refresh** - Balance updates after successful operations

### ⚠️ Limitations & Notes

1. **Balance Query** - The current SDK version does not expose a direct method to query Unified Balance on-chain. The app displays the status of deposit/spend operations but cannot directly read the Unified Balance amount. Consider upgrading @circle-fin/app-kit to the latest version if such functionality becomes available.

2. **Adapter Limitations** - Only Viem adapter is configured for browser wallets. For Modular Wallet or other adapters, additional setup is required.

3. **Network Support** - Unified Balance currently supports cross-chain transfers between Sepolia, Base Sepolia, and Arc Testnet. Real mainnet support requires mainnet RPC endpoints and USDC on mainnet chains.

4. **Gas/Fees** - Testnet operations are free or low-cost. Mainnet operations require paying network fees in native gas tokens (except on Arc, where USDC is the gas token).

5. **Recipient Address** - In Spend form, the recipient address must be a valid Ethereum-like address (0x...). Solana recipient support would require additional adapter setup.

## Project Structure

```
src/
  ├── components/
  │   ├── WalletControls.tsx      # Connect/Disconnect wallet UI
  │   ├── BalanceDisplay.tsx      # Shows wallet & unified balance
  │   ├── DepositForm.tsx         # Deposit into Unified Balance
  │   ├── SpendForm.tsx           # Spend from Unified Balance
  │   └── TransactionLog.tsx      # Transaction status log
  ├── config/
  │   └── unifiedBalanceChains.ts # Supported chains configuration
  ├── lib/
  │   ├── appKit.ts               # App Kit initialization & event listeners
  │   └── wagmi.ts                # Wagmi configuration for wallet connection
  ├── App.tsx                     # Main application component
  ├── main.tsx                    # React entry point
  └── index.css                   # Global styles
```

## Usage Examples

### Connect Wallet

Click "Connect Wallet" button, approve the connection in MetaMask.

### Deposit USDC into Unified Balance

1. Select a source chain (e.g., Sepolia)
2. Make sure you have USDC on that chain
3. Enter the amount to deposit (e.g., 1.00)
4. Click "Deposit"
5. Approve the transaction in your wallet
6. Monitor the status log for progress

### Spend from Unified Balance

1. Select a destination chain (e.g., Arc Testnet)
2. Enter the recipient address
3. Enter the amount to spend
4. Click "Spend"
5. Approve in your wallet
6. Monitor status log for completion

## Troubleshooting

### Wallet Not Connecting

- Ensure MetaMask is installed and unlocked
- Check that you're on a supported network
- Try refreshing the page and reconnecting

### Balance Not Updating

- After deposit/spend, wait a few seconds for the network to confirm
- Click the "Refresh Balance" button manually if needed
- Ensure you have sufficient balance on the source chain

### Transaction Fails

- Check wallet balance before initiating operations
- Ensure sufficient gas (testnet faucets available at https://sepoliafaucet.com/, https://basesepolia.org/)
- Verify recipient address format (must be valid 0x Ethereum address)
- Check browser console for detailed error messages

## Environment Variables

Optional environment variables for custom RPC endpoints:

| Variable | Default | Purpose |
|----------|---------|---------|
| `VITE_SEPOLIA_RPC_URL` | Public RPC | Sepolia network RPC |
| `VITE_BASE_SEPOLIA_RPC_URL` | Public RPC | Base Sepolia network RPC |
| `VITE_ARC_TESTNET_RPC_URL` | Public RPC | Arc Testnet network RPC |
| `VITE_APPKIT_DISABLE_ERROR_REPORTING` | false | Disable error reporting to Circle |

## Resources

- [App Kit Documentation](https://docs.arc.io/app-kit)
- [Unified Balance Guide](https://docs.arc.io/app-kit/unified-balance)
- [Adapter Setup](https://docs.arc.io/app-kit/tutorials/adapter-setups)
- [Arc Network](https://arc.io/)

## License

MIT
