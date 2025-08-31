# YEI FINANCE - Decentralized Money Market Protocol on LISK

A comprehensive decentralized non-custodial money market protocol built on LISK blockchain, featuring asset deposits, lending, borrowing, flash loans, and risk management. YEI FINANCE offers flexible and innovative financial solutions on the high-performance LISK network.

## 🌐 LISK Blockchain Integration

YEI FINANCE is specifically designed for LISK blockchain, leveraging its Ethereum-compatible infrastructure and Layer 2 capabilities for optimal DeFi operations.

### Supported Features

- **Asset Deposits**: Improve market liquidity by depositing assets and earn passive income ✅ **ACTIVE**
- **Over-collateralized Loans**: Access funds through secure collateralized borrowing ✅ **ACTIVE**
- **Flash Loans**: Uncollateralized borrowing for arbitrage and advanced strategies ✅ **ACTIVE**
- **Risk Management**: Advanced tools and insights for financial risk mitigation ✅ **ACTIVE**
- **YEI Token Rewards**: Earn YEI tokens for participating in the protocol ✅ **ACTIVE**

### LISK Network Components

- **Ethereum Compatibility**: Full EVM compatibility for seamless DeFi operations
- **Layer 2 Efficiency**: Optimized Layer 2 solution for fast and cost-effective transactions
- **High Performance**: Leverage LISK's infrastructure for efficient DeFi operations
- **Native DEX Integration**: Built-in order matching engine support

## 📍 Deployed Contracts on LISK Sepolia

YEI FINANCE Protocol is live on LISK Sepolia Testnet (Chain ID: 4202). Use these verified contract addresses:

### 🏛️ Core Protocol Contracts

| Contract                    | Address                                                                                                                        | Description                                        |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------- |
| **USDC Token (Real)**       | [`0xF242275d3a6527d877f2c927a82D9b057609cc71`](https://blockscout.lisk.com/address/0xF242275d3a6527d877f2c927a82D9b057609cc71) | Real USDC token for deposits and lending           |
| **YEI Finance Token (YEI)** | [`0x7C65F77a4EbEa3D56368A73A12234bB4384ACB28`](https://blockscout.lisk.com/address/0x7C65F77a4EbEa3D56368A73A12234bB4384ACB28) | Protocol reward token for liquidity providers      |
| **YEI FINANCE Protocol**    | [`0x0A4288139Fe63C4Cc082748c13973508C01476Eb`](https://blockscout.lisk.com/address/0x0A4288139Fe63C4Cc082748c13973508C01476Eb) | Main protocol for deposits, loans, and flash loans |
| **YEI FINANCE Vault**       | [`0xAA9A96863075B4E83D52CB7feADE77f097d0eFEC`](https://blockscout.lisk.com/address/0xAA9A96863075B4E83D52CB7feADE77f097d0eFEC) | ERC4626 vault with 10% APY and 0.5% withdrawal fee |

### 🔧 Protocol Configuration

- **Network**: LISK Mainnet (Primary) & LISK Sepolia (Testnet)
- **Mainnet Chain ID**: 1135
- **Testnet Chain ID**: 4202
- **Mainnet RPC**: `https://rpc.api.lisk.com`
- **Testnet RPC**: `https://rpc.sepolia-api.lisk.com`
- **Explorer**: [blockscout.lisk.com](https://blockscout.lisk.com/)
- **Faucet**: [faucet.lisk.com](https://faucet.lisk.com/)

### 💰 Token Information

- **USDC Token**: Real USDC deployed on LISK Mainnet
- **YEI Token**: 1,000,000 total supply deployed on LISK Mainnet (900K for users, 100K for protocol rewards)
- **Collateral Factor**: 80% LTV for borrowing
- **Annual Yield Rate**: 10% for vault deposits
- **Withdrawal Fee**: 0.5% (50 basis points)

### 🚀 Quick Start Integration

```javascript
// Contract addresses for your dApp integration
const YEI_CONTRACTS = {
  USDC_TOKEN: "0xF242275d3a6527d877f2c927a82D9b057609cc71",
  YEI_TOKEN: "0x7C65F77a4EbEa3D56368A73A12234bB4384ACB28",
  YEI_PROTOCOL: "0x0A4288139Fe63C4Cc082748c13973508C01476Eb",
  YEI_VAULT: "0xAA9A96863075B4E83D52CB7feADE77f097d0eFEC",
};

// LISK Network configuration
const LISK_SEPOLIA = {
  chainId: 4202,
  rpcUrl: "https://rpc.sepolia-api.lisk.com",
  explorer: "https://sepolia-blockscout.lisk.com/",
};
```

## 🏗️ Architecture Overview

YEI FINANCE implements a modular vault architecture optimized for LISK blockchain's capabilities:

### Core Modules

#### 📚 Libraries

- **`YieldMath.sol`** - Mathematical library for yield and interest calculations
  - Compound interest computation with Taylor series approximation
  - Linear yield calculations for short-term positions
  - Validation functions for rates and fees
  - Gas-optimized calculations for LISK network

#### 🏛️ Base Contracts

- **`VaultAccessControl.sol`** - Role-based access control system

  - Manager, Agent, and Pauser roles
  - Role validation and management
  - Access control modifiers

- **`VaultCore.sol`** - Core vault functionality

  - Strategy management (add/remove/execute)
  - Protocol integration lifecycle
  - Abstract contract for inheritance

- **`VaultFees.sol`** - Fee management system
  - Transaction fee calculation and collection
  - Treasury management for YEI ecosystem
  - Fee validation and limits

#### 🏦 Main Contracts

- **`Vault.sol`** - Complete vault implementation

  - ERC4626 compliance for asset management
  - Yield accrual and compounding
  - Strategy integration for LISK DeFi protocols
  - Fee management and distribution
  - Emergency pause functionality

- **`VaultFactory.sol`** - Factory for standardized vault creation

  - Automated vault deployment on LISK
  - Fee collection for vault creation
  - Default parameter management

- **`YeiFinanceProtocol.sol`** - Core YEI FINANCE protocol
  - Asset deposit and withdrawal functionality
  - Over-collateralized lending system
  - Flash loan capabilities
  - YEI token reward distribution
  - Risk management and collateral monitoring

## 🚀 Key Features

### 🔐 Access Control

- **Manager Role**: Strategy management, yield rate configuration, fee collection
- **Agent Role**: Strategy execution, reward harvesting, emergency operations
- **Pauser Role**: Emergency pause/unpause functionality
- **Owner**: Full administrative control and governance

### 💰 YEI FINANCE Money Market

- **Deposit Assets**: Earn passive income by providing liquidity to markets
- **Borrow Assets**: Access funds through over-collateralized loans (80% LTV)
- **Flash Loans**: Execute uncollateralized borrowing for arbitrage strategies
- **YEI Rewards**: Earn protocol tokens for participation and liquidity provision
- **Risk Management**: Real-time monitoring of collateral ratios and liquidation risks

### 🎯 LISK Network Optimization

- **Layer 2 Efficiency**: Optimized for LISK's Layer 2 architecture
- **Fast Finality**: Benefits from LISK's optimized transaction processing
- **Native Integration**: Built-in support for LISK ecosystem protocols
- **Gas Efficiency**: Optimized for LISK's cost-effective transactions

### 💸 Fee System

- **Protocol Fees**: Competitive rates for borrowing and lending
- **YEI Treasury**: Fee collection for protocol development and rewards
- **Dynamic Rates**: Interest rates adjust based on utilization
- **Reward Distribution**: Fees partially distributed as YEI token rewards

## 📁 Project Structure

```
contracts/
├── base/                    # Base modular contracts (inherited by Vault.sol)
│   ├── VaultAccessControl.sol (91 lines)
│   ├── VaultCore.sol (196 lines)
│   └── VaultFees.sol (150 lines)
├── libraries/               # Reusable libraries
│   └── YieldMath.sol (168 lines)
├── interfaces/              # Contract interfaces
│   ├── Strategies.sol (157 lines)
│   ├── IVaultFactory.sol (193 lines)
│   └── Vault.sol (142 lines)
├── strategies/              # YEI FINANCE strategy implementations
│   ├── CoreStrategy.sol (292 lines) # Generic strategy base
│   └── strategies.sol (351 lines)   # Strategy management
├── mocks/                   # Mock contracts for testing
│   ├── MockERC20.sol (25 lines)     # Mock tokens
│   ├── MockStakeHub.sol (153 lines) # Mock staking
│   ├── MockCoreAgent.sol (248 lines) # Mock agent
│   ├── YeiFinanceProtocol.sol (160+ lines) # YEI FINANCE protocol
│   ├── MockSushiSwap.sol (269 lines)
│   ├── MockToken.sol (40 lines)
│   ├── MockUniswapV3.sol (339 lines)
│   └── MockUSDC.sol (44 lines)
├── Vault.sol (464 lines)    # Main vault contract
└── VaultFactory.sol (463 lines) # Factory contract
```

## 🧪 Testing

Comprehensive test coverage for YEI FINANCE protocol on LISK:

- **25+ passing tests** for YeiFinanceProtocol covering all functionality
- **184 passing tests** for complete vault system
- **Unit tests** for each module and LISK integration
- **Integration tests** for complete DeFi workflows
- **Mock LISK contracts** for realistic testing environment
- **Security testing** for collateral and liquidation scenarios

### Test Categories

- Constructor and role validation
- Asset deposit and withdrawal operations
- Over-collateralized borrowing and repayment
- Flash loan execution and validation
- YEI token reward distribution
- Collateral ratio monitoring
- Risk management and liquidation
- Fee collection and distribution
- Emergency pause scenarios

## 🔧 Usage

### Deploying YEI FINANCE Protocol

```solidity
// Deploy YEI FINANCE protocol
YeiFinanceProtocol yeiProtocol = new YeiFinanceProtocol(
    underlyingToken,    // Base asset (e.g., USDC, ETH)
    yeiToken           // YEI reward token
);

// Deploy vault for YEI integration
Vault vault = new Vault(
    underlyingToken,   // Asset token address
    "YEI Vault Token", // Token name
    "yUSDC",          // Token symbol
    manager,          // Manager address
    agent,            // Agent address
    100,              // 1% withdrawal fee
    500,              // 5% annual yield rate
    treasury          // YEI treasury address
);
```

### Using the YEI FINANCE Protocol (Live on LISK Sepolia)

```javascript
// Connect to deployed YEI FINANCE Protocol
const YEI_PROTOCOL_ADDRESS = "0x0A4288139Fe63C4Cc082748c13973508C01476Eb";
const USDC_TOKEN_ADDRESS = "0xF242275d3a6527d877f2c927a82D9b057609cc71";
const YEI_TOKEN_ADDRESS = "0x7C65F77a4EbEa3D56368A73A12234bB4384ACB28";

// Get contract instances
const yeiProtocol = new ethers.Contract(
  YEI_PROTOCOL_ADDRESS,
  YeiProtocolABI,
  signer
);
const usdcToken = new ethers.Contract(USDC_TOKEN_ADDRESS, ERC20ABI, signer);
const yeiToken = new ethers.Contract(YEI_TOKEN_ADDRESS, ERC20ABI, signer);

// 1. Deposit assets to earn passive income (10% APY)
const depositAmount = ethers.parseUnits("100", 6); // 100 USDC (6 decimals)
await usdcToken.approve(YEI_PROTOCOL_ADDRESS, depositAmount);
await yeiProtocol.deposit(depositAmount);

// 2. Borrow against collateral (80% LTV)
const borrowAmount = ethers.parseUnits("50", 6); // 50 USDC (50% of 100 deposit)
await yeiProtocol.borrow(borrowAmount);

// 3. Repay loans
const repayAmount = ethers.parseUnits("25", 6);
await usdcToken.approve(YEI_PROTOCOL_ADDRESS, repayAmount);
await yeiProtocol.repay(repayAmount);

// 4. Claim YEI token rewards
await yeiProtocol.claimRewards();

// 5. Execute flash loan for arbitrage
const flashAmount = ethers.parseUnits("1000", 6);
await yeiProtocol.flashLoan(flashAmount);

// 6. Withdraw deposited assets
const withdrawAmount = ethers.parseUnits("50", 6);
await yeiProtocol.withdraw(withdrawAmount);
```

### YEI FINANCE Vault Integration

```javascript
// Connect to YEI FINANCE Vault (ERC4626)
const YEI_VAULT_ADDRESS = "0xAA9A96863075B4E83D52CB7feADE77f097d0eFEC";
const yeiVault = new ethers.Contract(YEI_VAULT_ADDRESS, VaultABI, signer);

// Deposit USDC to earn 10% APY
const vaultDepositAmount = ethers.parseUnits("1000", 6);
await usdcToken.approve(YEI_VAULT_ADDRESS, vaultDepositAmount);
await yeiVault.deposit(vaultDepositAmount, userAddress);

// Check shares and assets
const userShares = await yeiVault.balanceOf(userAddress);
const userAssets = await yeiVault.convertToAssets(userShares);

// Withdraw with 0.5% fee
const withdrawShares = ethers.parseUnits("500", 6); // 500 yUSDC shares
await yeiVault.redeem(withdrawShares, userAddress, userAddress);
```

### LISK Network Integration

```javascript
// LISK Mainnet Configuration
const LISK_MAINNET_CONFIG = {
  chainId: 1135,
  name: "LISK Mainnet",
  rpcUrl: "https://rpc.api.lisk.com",
  explorer: "https://blockscout.lisk.com/",
  faucet: "https://faucet.lisk.com/",
};

// Add LISK Mainnet to MetaMask
await window.ethereum.request({
  method: "wallet_addEthereumChain",
  params: [
    {
      chainId: "0x46f", // 1135 in hex
      chainName: "LISK Mainnet",
      nativeCurrency: {
        name: "ETH",
        symbol: "ETH",
        decimals: 18,
      },
      rpcUrls: [LISK_MAINNET_CONFIG.rpcUrl],
      blockExplorerUrls: [LISK_MAINNET_CONFIG.explorer],
    },
  ],
});
```

## 🔒 Security Features

- **Reentrancy Protection**: All external calls secured against reentrancy
- **Collateral Monitoring**: Real-time collateral ratio validation
- **Liquidation Protection**: Automatic liquidation prevention mechanisms
- **Access Control**: Multi-role permission system
- **Emergency Pause**: Protocol-wide emergency stop functionality
- **Rate Limits**: Maximum borrowing and fee limits
- **Flash Loan Security**: Atomic transaction requirements
- **Input Validation**: Comprehensive parameter validation
- **Custom Errors**: Gas-efficient error handling with clear messages

## 📊 Gas Optimization for LISK

- **Layer 2 Features**: Utilizes LISK's Layer 2 efficiency and fast finality
- **Efficient Calculations**: Optimized yield computation algorithms
- **Batch Operations**: Multi-asset operations in single transactions
- **Storage Optimization**: Minimal state variable footprint
- **Library Usage**: Reusable mathematical and utility functions
- **LISK Integration**: Native order matching and processing

## 🛠️ Development

### Prerequisites

- Node.js 18+
- Hardhat
- Solidity 0.8.26+

### Setup

```bash
npm install
npx hardhat compile
npx hardhat test
```

### LISK Network Scripts

```bash
# Complete YEI FINANCE System Deployment
npm run deploy:yei:sepolia          # Deploy on LISK Sepolia testnet
npm run deploy:yei:mainnet          # Deploy on LISK mainnet

# Protocol Testing
npm run test:yei-finance            # Test YEI FINANCE protocol
npm run test:lisk-integration       # Test LISK network integration

# Asset Management
npm run tokens:lisk-sepolia         # Get test tokens on LISK Sepolia
npm run interact:yei-sepolia        # Interact with protocol

# Monitoring
npm run status:yei-sepolia          # Check protocol status
npm run monitor:lisk                # Monitor LISK network status
```

## 📈 Performance on LISK

- **Layer 2 Efficiency**: Benefits from LISK's Layer 2 infrastructure
- **Fast Transactions**: Optimized transaction processing on LISK
- **Cost Effective**: Optimized gas usage for LISK network
- **Scalable Processing**: Multi-strategy execution optimization
- **Scalable Architecture**: Ready for LISK ecosystem growth

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch focused on YEI FINANCE improvements
3. Add comprehensive tests for new functionality
4. Ensure LISK network compatibility
5. Submit a pull request with clear documentation

## 📄 License

MIT License - see LICENSE file for details

## 🔗 Links

### YEI FINANCE Resources

- [YEI FINANCE Documentation](https://docs.yei.finance/)
- [YEI FINANCE Protocol Overview](https://yei.finance/)
- [YEI Community](https://discord.gg/yeifinance)

### LISK Network Resources

- [LISK Network Official](https://lisk.com/)
- [LISK Documentation](https://docs.lisk.com/)
- [LISK Developer Portal](https://docs.lisk.com/developer/)
- [LISK Testnet Faucet](https://faucet.lisk.com/)
- [LISK Block Explorer](https://blockscout.lisk.com/)

### Development Resources

- [OpenZeppelin Contracts](https://openzeppelin.com/contracts/)
- [ERC4626 Standard](https://eips.ethereum.org/EIPS/eip-4626)
- [Hardhat Framework](https://hardhat.org/)

## 🏗️ Quick Start for YEI FINANCE on LISK

### Complete Development Flow

1. **Setup Environment**

```bash
# Clone and install
git clone <repository>
cd contracts-core
npm install

# Setup environment variables (create .env file)
# Add: PRIV_KEY, LISK_SCAN_KEY, etc.
```

2. **Development & Testing**

```bash
# Run YEI FINANCE tests
npm run test:yei-finance

# Deploy on LISK Sepolia testnet
npm run deploy:yei:sepolia

# Get test tokens
npm run tokens:lisk-sepolia
```

3. **Deploy YEI FINANCE System**

```bash
# Deploy complete protocol (recommended)
npm run deploy:yei:sepolia

# Interact with protocol
npm run interact:yei-sepolia
```

4. **Monitor & Manage**

```bash
# Check protocol status
npm run status:yei-sepolia

# Monitor liquidity and utilization
npm run monitor:yei-protocol
```

## 📊 LISK Network Configuration

### Sepolia Testnet

- **Chain ID**: 4202
- **RPC**: https://rpc.sepolia-api.lisk.com
- **Explorer**: https://sepolia-blockscout.lisk.com/
- **Faucet**: https://faucet.lisk.com/

### Features

- **Layer 2**: Built on Ethereum Layer 2 infrastructure
- **Fast Transactions**: Optimized for DeFi operations
- **Consensus**: Proof of Stake with fast finality
- **EVM Compatibility**: Full Ethereum Virtual Machine compatibility

---

**YEI FINANCE** - Democratizing Access to DeFi on LISK Blockchain
