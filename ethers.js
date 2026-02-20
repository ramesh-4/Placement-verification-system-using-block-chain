const provider = new ethers.BrowserProvider(window.ethereum);
const signer = await provider.getSigner();

const contract = new ethers.Contract(
   CONTRACT_ADDRESS,
   ABI,
   signer
);
