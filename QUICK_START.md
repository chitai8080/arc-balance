# Arc Unified Balance - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Prerequisites

- **Node.js 18+** installed
- **npm** or **yarn** package manager
- **MetaMask** or other EIP-1193 compatible wallet browser extension
- **Test USDC tokens** on supported networks (see testnet faucets below)

### Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages:
- `@circle-fin/app-kit` - Circle's unified balance SDK
- `@circle-fin/adapter-viem-v2` - Browser wallet adapter
- `react` & `react-dom` - UI framework
- `wagmi` - Wallet connection library
- `viem` - EVM client library
- `tailwindcss` - Styling framework

### Step 2: Configure Environment (Optional)

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Edit `.env.local` to set custom RPC endpoints if desired. If not set, public RPCs will be used.

### Step 3: Start Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5173/`

### Step 4: Connect Your Wallet

1. Click **"Connect Wallet"** button
2. Approve connection in MetaMask
3. Make sure you're on one of the supported testnets

## 📚 Supported Networks

| Network | Chain ID | Faucet | Purpose |
|---------|----------|--------|---------|
| **Sepolia** | 11155111 | [sepoliafaucet.com](https://sepoliafaucet.com) | Ethereum testnet, source for deposits |
| **Base Sepolia** | 84532 | [basesepolia.org](https://basesepolia.org) | Base testnet, source for deposits |
| **Arc Testnet** | 5042002 | [Request on Discord](https://discord.com/invite/buildonarc) | Arc native chain, great for spending |

## 🔄 Basic Workflow

### 1. **Deposit into Unified Balance**

```
1. Select source chain (Sepolia, Base Sepolia, or Arc Testnet)
2. Ensure you have USDC on that chain
3. Enter amount to deposit (e.g., 1.00)
4. Click "Deposit"
5. Approve transaction in wallet
6. Monitor status log for progress
```

### 2. **Spend from Unified Balance**

```
1. Select destination chain
2. Enter recipient address (must be valid 0x Ethereum address)
3. Enter amount to spend
4. Click "Spend"
5. Approve in wallet
6. Track completion in status log
```

## 🛠️ Available Commands

```bash
# Development with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run linting
npm run lint
```

## 📝 File Structure

```
arc-unified-balance/
├── src/
│   ├── components/
│   │   ├── WalletControls.tsx      # Connect/disconnect UI
│   │   ├── BalanceDisplay.tsx      # Balance information
│   │   ├── DepositForm.tsx         # Deposit operation
│   │   ├── SpendForm.tsx           # Spend operation
│   │   └── TransactionLog.tsx      # Status tracking
│   ├── config/
│   │   └── unifiedBalanceChains.ts # Supported chains config
│   ├── lib/
│   │   ├── appKit.ts               # App Kit setup
│   │   └── wagmi.ts                # Wallet connection config
│   ├── App.tsx                     # Main component
│   └── main.tsx                    # Entry point
├── package.json                    # Dependencies
├── vite.config.ts                  # Vite configuration
├── tsconfig.json                   # TypeScript config
├── index.html                      # HTML template
└── README.md                        # Full documentation
```

## 🔍 Understanding the Code Flow

### Connect Wallet
```
User clicks "Connect" → wagmi connects via MetaMask → App Kit initializes → Balance updates
```

### Deposit Flow
```
User inputs amount → Selects source chain → Clicks "Deposit" → 
App Kit calls deposit() → Events fired (approve → burn → attestation → mint) → 
Status log updates → Balance refreshes
```

### Spend Flow
```
User enters recipient & amount → Selects destination → Clicks "Spend" → 
App Kit calls spend() → Chain switches if needed → 
Events tracked → Status updates → Balance refreshes
```

## 🐛 Troubleshooting

### Wallet Not Connecting
- ✅ Ensure MetaMask is installed and unlocked
- ✅ Check you're on a supported network
- ✅ Try refreshing and reconnecting

### "Chain not supported" Error
- ✅ Only Sepolia, Base Sepolia, and Arc Testnet are supported
- ✅ Switch network in MetaMask before connecting

### Insufficient Balance
- ✅ Get test USDC from the faucet links above
- ✅ Wait for transaction confirmation (usually 30-60 seconds)

### Transaction Failed
- ✅ Check you have enough balance
- ✅ Verify recipient address format (must be valid Ethereum address)
- ✅ Check browser console for detailed error
- ✅ Ensure sufficient gas on destination chain

### Can't See Unified Balance
- ✅ This is expected - the current SDK version doesn't expose a direct query method
- ✅ You can track your balance through the status logs
- ✅ Check the README for more details

## 💡 Advanced Usage

### Custom RPC Endpoints

Create `.env.local`:

```env
VITE_SEPOLIA_RPC_URL=https://your-custom-sepolia-rpc.com
VITE_BASE_SEPOLIA_RPC_URL=https://your-custom-base-rpc.com
VITE_ARC_TESTNET_RPC_URL=https://your-custom-arc-rpc.com
```

### Disable Error Reporting

```env
VITE_APPKIT_DISABLE_ERROR_REPORTING=true
```

### Build for Production

```bash
npm run build
# Output will be in the dist/ folder
npm run preview  # Test the production build
```

## 🌐 Deployment

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Upload the dist/ folder to Netlify
```

## 📖 More Resources

- **[App Kit Documentation](https://docs.arc.io/app-kit)** - Official SDK docs
- **[Unified Balance Guide](https://docs.arc.io/app-kit/unified-balance)** - Detailed Unified Balance API
- **[Adapter Setup](https://docs.arc.io/app-kit/tutorials/adapter-setups)** - Adapter configuration
- **[Arc Network](https://arc.io/)** - About Arc network
- **[Circle Developer Docs](https://developers.circle.com/)** - Circle ecosystem

## 🆘 Getting Help

- **Discord**: [Arc Community](https://discord.com/invite/buildonarc)
- **Docs**: [Arc Docs](https://docs.arc.io/)
- **GitHub Issues**: Check this project's issues
- **Console Logs**: Open browser DevTools (F12) for detailed error messages

## ✨ Features

- ✅ Single-page application (no server required)
- ✅ Real-time transaction status tracking
- ✅ Responsive design (desktop & mobile)
- ✅ Auto balance refresh after operations
- ✅ Multi-chain support (Sepolia, Base Sepolia, Arc Testnet)
- ✅ Type-safe TypeScript implementation
- ✅ Clean component-based architecture

## 📄 License

MIT - Feel free to use this project for learning and building!

---

**Happy building!** 🎉

For questions or issues, please refer to the full [README.md](./README.md) or the official [Arc Unified Balance documentation](https://docs.arc.io/app-kit/unified-balance).
