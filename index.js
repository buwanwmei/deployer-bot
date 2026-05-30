require("dotenv").config();
const { ethers } = require("ethers");
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY);
console.log("deployer", wallet.address);
