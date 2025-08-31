import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import "@nomicfoundation/hardhat-ignition-ethers";
import "dotenv/config";

const config: HardhatUserConfig = {
  solidity: {
    compilers: [
      {
        version: "0.8.26",
        settings: {
          evmVersion: "shanghai",
          optimizer: {
            enabled: true,
            runs: 200,
          },
        },
      },
    ],
  },
  networks: {
    hardhat: {
      chainId: 31337,
    },
    lisk_sepolia: {
      url: "https://rpc.sepolia-api.lisk.com",
      accounts: process.env.PRIV_KEY ? [process.env.PRIV_KEY] : [],
      chainId: 4202,
    },
    lisk_mainnet: {
      url: "https://rpc.api.lisk.com",
      accounts: process.env.PRIV_KEY ? [process.env.PRIV_KEY] : [],
      chainId: 1135,
    },
  },
  ...(process.env.LISK_SCAN_KEY && {
    etherscan: {
      apiKey: {
        lisk_sepolia: process.env.LISK_SCAN_KEY,
        lisk_mainnet: process.env.LISK_SCAN_KEY,
      },
      customChains: [
        {
          network: "lisk_sepolia",
          chainId: 4202,
          urls: {
            apiURL: "https://sepolia-blockscout.lisk.com/api",
            browserURL: "https://sepolia-blockscout.lisk.com/",
          },
        },
        {
          network: "lisk_mainnet",
          chainId: 1135,
          urls: {
            apiURL: "https://blockscout.lisk.com/api",
            browserURL: "https://blockscout.lisk.com/",
          },
        },
      ],
    },
  }),
  ignition: {
    requiredConfirmations: 1,
  },
};

export default config;
