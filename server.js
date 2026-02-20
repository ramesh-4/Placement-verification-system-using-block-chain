const express = require("express");
const multer = require("multer");
const crypto = require("crypto");
const ethers = require("ethers");
const fs = require("fs");

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const upload = multer({ dest: "uploads/" });

// Connect to Ganache
const provider = new ethers.providers.JsonRpcProvider("http://127.0.0.1:7545");
const wallet = new ethers.Wallet("0x01e6f6c64a913cbc2687dafd6f437a69f8e3ab98264e3155c282acbbfc4cac41", provider);

// Contract ABI (copy from artifacts after compile)
const contractAddress = "0xADA688af4DE3399e70c1dabfb72b935E92e00818";
const abi = require("./artifacts/contracts/PlacementVerification.sol/PlacementVerification.json").abi;

const contract = new ethers.Contract(contractAddress, abi, wallet);

// Upload Placement
app.post("/add", upload.single("file"), async (req, res) => {

    const fileBuffer = fs.readFileSync(req.file.path);

    const hash = crypto.createHash("sha256")
                       .update(fileBuffer)
                       .digest("hex");

    await contract.addPlacement(
        req.body.regNo,
        req.body.studentName,
        req.body.company,
        req.body.salary,
        hash
    );

    res.json({ message: "Placement added", hash });
});

// Verify Placement
app.get("/verify/:regNo", async (req, res) => {

    const data = await contract.verifyPlacement(req.params.regNo);

    res.json({
        studentName: data[0],
        company: data[1],
        salary: data[2],
        pdfHash: data[3]
    });
});

app.listen(5000, () => console.log("Server running on port 5000"));
console.log(require("fs").existsSync("./artifacts/contracts/PlacementVerification.sol/PlacementVerification.json"));
