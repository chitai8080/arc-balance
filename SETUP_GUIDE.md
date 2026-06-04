# Arc Unified Balance - Complete Setup Guide

## 📖 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Installation Steps](#installation-steps)
3. [Configuration](#configuration)
4. [Running the App](#running-the-app)
5. [Testing the Functionality](#testing-the-functionality)
6. [Project Structure](#project-structure)
7. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### System Requirements

- **Node.js**: Version 18.0.0 or higher
  - Check version: `node --version`
  - [Download Node.js](https://nodejs.org/)

- **npm**: Comes with Node.js, version 10 or higher
  - Check version: `npm --version`
  - Or use **yarn** if preferred: `yarn --version`

### Browser Requirements

- **Modern browser** with Web3 support:
  - Chrome 90+
  - Firefox 88+
  - Safari 15+
  - Edge 90+

### Wallet Setup

- **MetaMask** browser extension
  - [Install MetaMask](https://metamask.io/)
  - Create or import a wallet account
  - Make sure it's unlocked when testing

### Test Networks Configuration

Add these test networks to MetaMask:

#### Sepolia (Ethereum Testnet)
```
Network Name: Sepolia
RPC URL: https://rpc.sepolia.org
Chain ID: 11155111
Currency Symbol: ETH
Block Explorer: https://sepolia.etherscan.io
```

#### Base Sepolia
```
Network Name: Base Sepolia
RPC URL: https://sepolia.base.org
Chain ID: 84532
Currency Symbol: ETH
Block Explorer: https://sepolia.basescan.org
```

#### Arc Testnet
```
Network Name: Arc Testnet
RPC URL: https://rpc.testnet.arc.io
Chain ID: 5042002
Currency Symbol: USDC
Block Explorer: https://testnet.arcscan.io
```

### Test Tokens

Get test USDC on testnets:

**Sepolia USDC:**
1. Go to [sepoliafaucet.com](https://sepoliafaucet.com)
2. Connect your wallet
3. Request USDC (or ETH to pay for transactions)

**Base Sepolia USDC:**
1. Go to [basesepolia.org](https://basesepolia.org)
2. Use the faucet
3. Get USDC tokens

**Arc Testnet USDC:**
1. Join [Arc Discord Community](https://discord.com/invite/buildonarc)
2. Request testnet USDC from the team
3. Or bridge USDC from Sepolia to Arc using the app

---

## Installation Steps

### Step 1: Clone or Download the Project

```bash
# Navigate to the project directory
cd e:\source-code\blockchain\chitai-8080\arc-unified-balance
```

Or if you're in a different location:

```bash
cd your-project-path/arc-unified-balance
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs all required packages:

```
✓ @circle-fin/app-kit@1.7.0
✓ @circle-fin/adapter-viem-v2@1.11.2
✓ react@19.2.6
✓ react-dom@19.2.6
✓ viem@2.52.0
✓ wagmi@3.6.16
✓ typescript@6.0.2
✓ tailwindcss@4.3.0
✓ vite@8.0.12
... and more
```

**Installation time:** ~2-3 minutes depending on internet speed

**If you use yarn:**
```bash
yarn install
```

### Step 3: Verify Installation

```bash
npm --version   # Should be 10+
node --version  # Should be 18+
ls node_modules | grep circle  # Should show circle-fin packages
```

---

## Configuration

### Environment Variables (Optional)

By default, the app uses public RPC endpoints. To use custom RPC endpoints:

#### Step 1: Create `.env.local` File

In the project root directory, create a file named `.env.local`:

```bash
# On Windows (PowerShell)
New-Item -Path .env.local -ItemType File

# On macOS/Linux
touch .env.local
```

Or copy from the example:

```bash
# Copy the example file
cp .env.example .env.local
```

#### Step 2: Add RPC Endpoints

Edit `.env.local` and add your preferred RPC endpoints:

```env
# Sepolia RPC
VITE_SEPOLIA_RPC_URL=https://rpc.sepolia.org

# Base Sepolia RPC
VITE_BASE_SEPOLIA_RPC_URL=https://sepolia.base.org

# Arc Testnet RPC
VITE_ARC_TESTNET_RPC_URL=https://rpc.testnet.arc.io

# Optional: Disable error reporting
VITE_APPKIT_DISABLE_ERROR_REPORTING=false
```

#### Step 3: Save and Restart

After editing `.env.local`:
1. Save the file
2. Restart the dev server (if running)
3. Changes take effect immediately

### Configuration Verification

To verify your setup is correct:

```bash
# Check if .env.local is recognized (optional)
cat .env.local  # Show contents (macOS/Linux)
type .env.local # Show contents (Windows)

# Check if node_modules has all packages
npm ls @circle-fin/app-kit
# Should show: @circle-fin/app-kit@1.7.0
```

---

## Running the App

### Development Mode (Recommended)

Start the development server with hot-reload:

```bash
npm run dev
```

Expected output:

```
  VITE v8.0.12  ready in 234 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

**What this does:**
- Starts dev server on `http://localhost:5173`
- Auto-reloads when you edit files
- Hot module replacement (changes appear instantly)
- Shows errors in the browser console

**To stop the server:**
- Press `Ctrl+C` in the terminal

### Production Build

Build the app for production:

```bash
npm run build
```

Expected output:

```
  dist/index.html                           0.45 kB │ gzip:  0.30 kB
  dist/assets/index-xxx.js            123.45 kB │ gzip: 35.67 kB
  dist/assets/index-xxx.css            12.34 kB │ gzip:  2.34 kB

  ✓ built in 12.34s
```

**What this produces:**
- Optimized files in `dist/` folder
- Ready for deployment
- Smaller bundle size with minification

### Preview Production Build

Test the production build locally:

```bash
npm run preview
```

Opens at `http://localhost:4173` (production build)

### Linting

Check code quality:

```bash
npm run lint
```

Shows any code style issues (ESLint)

---

## Testing the Functionality

### Test Checklist

Follow this checklist to verify everything works:

#### 1. Wallet Connection Test ✓

```
[ ] Start the dev server (npm run dev)
[ ] Open http://localhost:5173 in browser
[ ] See "Arc Unified Balance" heading
[ ] See "Connect Wallet" button
[ ] Click "Connect Wallet"
[ ] MetaMask popup appears
[ ] Approve connection
[ ] See connected address on screen
[ ] Address is shortened (0x...xxxx format)
```

#### 2. Balance Display Test ✓

```
[ ] Stay connected to wallet
[ ] See "Wallet Balance" section
[ ] See "Unified Balance" section
[ ] Both show readable format
[ ] Unified Balance shows "Not Available" message
[ ] See "Refresh Balance" button
[ ] Click refresh button (no errors)
```

#### 3. Deposit Test ✓

```
[ ] Switch to Sepolia in MetaMask
[ ] Ensure you have USDC on Sepolia
[ ] See "Deposit into Unified Balance" form
[ ] Source chain shows "Sepolia (Ethereum)"
[ ] Enter amount: 0.1
[ ] Click "Deposit" button
[ ] MetaMask transaction popup appears
[ ] Approve the transaction
[ ] Watch the status log
[ ] See steps: approve → burn → attestation → mint
[ ] Status changes from pending to success
[ ] No errors in the log
```

#### 4. Spend Test ✓

```
[ ] See "Spend from Unified Balance" form
[ ] Destination chain: select "Arc Testnet"
[ ] Enter recipient address (your own or test address)
[ ] Address field turns green when valid (starts with 0x...)
[ ] Enter amount: 0.05
[ ] "Spend" button becomes clickable
[ ] Click "Spend"
[ ] MetaMask chain switch popup may appear
[ ] Approve chain switch if prompted
[ ] MetaMask transaction popup appears
[ ] Approve transaction
[ ] Watch status log
[ ] See confirmation of successful spend
```

#### 5. Disconnect Test ✓

```
[ ] Click "Disconnect Wallet" button
[ ] Popup appears asking to confirm
[ ] Click "Disconnect" in popup
[ ] Connected address disappears
[ ] Forms hide
[ ] See "Connect Your Wallet" message
```

### Expected App Behavior

**When Connected:**
```
✓ Wallet Controls show connected address
✓ Balance Display is visible
✓ Both forms (Deposit & Spend) are accessible
✓ Transaction Log tracks operations
```

**When Disconnected:**
```
✓ Shows "Connect Your Wallet" message
✓ Shows feature list
✓ Forms are hidden
✓ Balance display is hidden
✓ Only "Connect Wallet" button is visible
```

**During Operations:**
```
✓ Buttons show loading state ("Depositing...", "Processing...")
✓ Buttons are disabled while processing
✓ Status log updates in real-time
✓ Each step shows: Step Name, Status, Message, Time
✓ Success/Error status is color-coded
```

---

## Project Structure

### Key Files

```
arc-unified-balance/
│
├── 📄 package.json          # Dependencies & build scripts
├── 📄 tsconfig.json         # TypeScript configuration
├── 📄 vite.config.ts        # Vite build config
├── 📄 index.html            # HTML entry point
├── 📄 .env.example          # Example environment variables
├── 📄 .env.local            # Your environment variables (create this)
├── 📄 .gitignore            # Git ignore rules
├── 📄 README.md             # Full documentation
├── 📄 QUICK_START.md        # Quick start guide
├── 📄 IMPLEMENTATION.md     # Technical implementation details
│
└── 📁 src/                  # Source code
    ├── 📄 main.tsx          # React entry point
    ├── 📄 App.tsx           # Main application component
    ├── 📄 index.css         # Global styles
    │
    ├── 📁 components/       # UI Components
    │   ├── WalletControls.tsx      # Connect/Disconnect
    │   ├── BalanceDisplay.tsx      # Balance information
    │   ├── DepositForm.tsx         # Deposit form
    │   ├── SpendForm.tsx           # Spend form
    │   └── TransactionLog.tsx      # Transaction tracking
    │
    ├── 📁 config/           # Configuration
    │   └── unifiedBalanceChains.ts # Chain definitions
    │
    └── 📁 lib/              # Library functions
        ├── appKit.ts        # App Kit setup
        └── wagmi.ts         # Wallet configuration
```

### How Files Work Together

```
main.tsx
  └─> App.tsx (Main component)
      ├─> WalletControls.tsx (User connects wallet)
      ├─> BalanceDisplay.tsx (Shows USDC balance)
      ├─> DepositForm.tsx (User deposits USDC)
      ├─> SpendForm.tsx (User spends USDC)
      └─> TransactionLog.tsx (Shows operation progress)

lib/wagmi.ts
  └─> Configures wallet connection

lib/appKit.ts
  └─> Initializes Circle App Kit SDK

config/unifiedBalanceChains.ts
  └─> Defines supported networks
```

---

## Troubleshooting

### Installation Issues

#### Problem: `npm install` fails with permission errors
```
❌ EACCES: permission denied
```

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Try installing with sudo (not recommended)
# Better: Update npm
npm install -g npm@latest

# Then try again
npm install
```

#### Problem: Missing node_modules
```
❌ Cannot find module '@circle-fin/app-kit'
```

**Solution:**
```bash
# Reinstall all dependencies
rm -rf node_modules package-lock.json  # macOS/Linux
rmdir /s node_modules                  # Windows
npm install
```

---

### Running Issues

#### Problem: Port 5173 already in use
```
❌ Port 5173 is in use
```

**Solution:**
```bash
# Kill the process using port 5173
lsof -i :5173 | grep -v PID | awk '{print $2}' | xargs kill -9  # macOS/Linux

# Or use a different port
npm run dev -- --port 3000
```

#### Problem: Module not found error
```
❌ Cannot find module './config/unifiedBalanceChains'
```

**Solution:**
```bash
# Clear Vite cache
rm -rf node_modules/.vite  # macOS/Linux
rmdir /s node_modules\.vite  # Windows

# Restart dev server
npm run dev
```

---

### Wallet Connection Issues

#### Problem: MetaMask not connecting
```
❌ Wallet connection failed
```

**Checklist:**
- [ ] MetaMask extension is installed
- [ ] MetaMask is unlocked (not locked)
- [ ] You're on a supported network (Sepolia, Base Sepolia, Arc Testnet)
- [ ] Try hardrefresh: `Ctrl+Shift+R` (Windows/Linux) or `Cmd+Shift+R` (Mac)
- [ ] Try in incognito mode (check MetaMask permissions)

#### Problem: Wrong network showing
```
❌ Network is "Ethereum Mainnet" but need "Sepolia"
```

**Solution:**
1. Open MetaMask
2. Click network dropdown at top
3. Select "Sepolia" (or whichever testnet you need)
4. Refresh the app

#### Problem: "Chain not supported" error
```
❌ Your connected chain is not supported
```

**Fix:**
- Only these chains are supported: Sepolia, Base Sepolia, Arc Testnet
- Switch to one of these in MetaMask
- App will automatically recognize it

---

### Balance & Funding Issues

#### Problem: No USDC balance showing
```
❌ Balance shows 0.00 USDC
```

**Reasons:**
1. No USDC on the selected chain yet
2. Balance query not available in current SDK (known limitation)

**Solution:**
- Get test USDC from [sepoliafaucet.com](https://sepoliafaucet.com)
- Wait 60 seconds for transaction confirmation
- Refresh the balance

#### Problem: Can't get test tokens
```
❌ Faucet not working
```

**Try these faucets:**
- **Sepolia ETH/USDC**: [sepoliafaucet.com](https://sepoliafaucet.com)
- **Base Sepolia**: [basesepolia.org](https://basesepolia.org)
- **Arc Testnet**: Ask in [Arc Discord](https://discord.com/invite/buildonarc)

---

### Transaction Issues

#### Problem: Deposit fails with error
```
❌ Deposit failed: Not enough balance
```

**Solution:**
- Make sure you have USDC on the source chain
- Amount must be > 0
- You need gas to pay for the transaction

#### Problem: Recipient address rejected
```
❌ Spend failed: Invalid recipient address
```

**Fix:**
- Recipient must be Ethereum address format: `0x` followed by 40 hex characters
- Example valid address: `0x1234567890123456789012345678901234567890`
- No spaces or special characters

#### Problem: Transaction pending forever
```
❌ Transaction stuck for 10+ minutes
```

**Solution:**
1. Check [block explorer](https://sepolia.etherscan.io) for transaction status
2. If transaction is confirmed but log doesn't update, refresh page
3. If transaction failed, try again with slightly more gas

---

### Display & Performance Issues

#### Problem: App looks broken on mobile
```
❌ Layout is wrong on phone
```

**Solution:**
- This is a responsive app but designed for desktop first
- Try full-screen mode
- Ensure browser zoom is 100%
- Try different browser if possible

#### Problem: App is slow / laggy
```
❌ Slow interaction, freezing
```

**Solutions:**
```bash
# Rebuild the app
npm run build

# Clear cache and restart
rm -rf node_modules/.vite
npm run dev
```

#### Problem: Styles not loading
```
❌ App has no colors/styles
```

**Solution:**
```bash
# Reinstall TailwindCSS
npm install -D tailwindcss

# Restart dev server
npm run dev
```

---

### Developer Tools & Debugging

#### Enable Browser Console Logs

1. Press `F12` to open DevTools
2. Go to "Console" tab
3. All errors and logs will show here
4. Look for red errors before reporting issues

#### Check Network Requests

1. Press `F12` for DevTools
2. Go to "Network" tab
3. Refresh page
4. Watch requests to RPC endpoints
5. Check for failed requests (red status codes)

#### View Wallet Logs

In MetaMask:
1. Open MetaMask
2. Click menu (three dots)
3. View "Connected sites"
4. Check if app is listed
5. Open DevTools for MetaMask extension (F12 on MetaMask popup)

---

### Getting Help

**Before asking for help, collect this information:**

```markdown
- OS: Windows / macOS / Linux
- Browser: Chrome / Firefox / Safari / Edge (version)
- Node.js version: (npm --version, node --version)
- Error message: (full error text)
- Steps to reproduce: (what you did)
- Screenshots: (optional but helpful)
```

**Where to get help:**

1. **Discord**: [Arc Community](https://discord.com/invite/buildonarc)
2. **Docs**: [Arc Unified Balance Docs](https://docs.arc.io/app-kit/unified-balance)
3. **GitHub**: Check issues in the project repository
4. **Console**: Check browser F12 console for error messages

---

## Quick Reference

### Common Commands

```bash
npm install              # Install dependencies
npm run dev             # Start development server
npm run build           # Build for production
npm run preview         # Preview production build
npm run lint            # Check code style
npm cache clean --force # Clear npm cache
```

### Quick Links

- 🔗 [Arc Unified Balance Docs](https://docs.arc.io/app-kit/unified-balance)
- 🔗 [App Kit Reference](https://docs.arc.io/app-kit)
- 🔗 [Viem Documentation](https://viem.sh/)
- 🔗 [Wagmi Documentation](https://wagmi.sh/)
- 🔗 [React Documentation](https://react.dev/)

### Network RPC URLs (Free Public)

```
Sepolia:       https://rpc.sepolia.org
Base Sepolia:  https://sepolia.base.org
Arc Testnet:   https://rpc.testnet.arc.io
```

### Contract Addresses

USDC on testnets:
- Sepolia: `0x1c7D4B196Cb0C6f48415468a2EB86521E9c0507f`
- Base Sepolia: `0x036CBD53842c5426634e7929541eC2318f3dCF7e`
- Arc Testnet: Native (USDC is gas token)

---

## Next Steps

1. ✅ Install dependencies
2. ✅ Set up wallet with test networks
3. ✅ Get test USDC tokens
4. ✅ Start dev server
5. ✅ Connect wallet and test functionality
6. ✅ Build for production when ready

---

**You're all set!** 🚀 Start exploring Arc Unified Balance!

For detailed technical information, see [IMPLEMENTATION.md](./IMPLEMENTATION.md).
