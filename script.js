<!DOCTYPE html>
<html>
<head>
    <title>Happy Birthday 🎉</title>
    <style>
        body {
            background: linear-gradient(to right, #ff9a9e, #fad0c4);
            font-family: Arial, sans-serif;
            text-align: center;
            padding-top: 50px;
            color: #fff;
        }
        h1 {
            font-size: 3em;
        }
        p {
            font-size: 1.5em;
        }
        .card {
            background: rgba(255,255,255,0.2);
            padding: 30px;
            border-radius: 20px;
            display: inline-block;
            margin-bottom: 30px;
        }
        #qr-section {
            margin-top: 30px;
        }
        input, button {
            padding: 10px;
            font-size: 1em;
            border-radius: 5px;
            border: none;
            margin: 5px;
        }
        button {
            background-color: #ff6f91;
            color: #fff;
            cursor: pointer;
        }
        button:hover {
            background-color: #ff4757;
        }
    </style>
</head>
<body>

    <div class="card">
        <h1>🎂 Happy Birthday! 🎉</h1>
        <p>Wishing you love, laughter, and endless happiness 🥳💖</p>
        <p>Have an amazing day! 🎁✨</p>
    </div>

    <div id="qr-section">
        <input type="text" id="text-input" placeholder="Enter name or message">
        <button id="generate-btn">Generate QR Code</button>
        <div id="qrcode"></div>
    </div>

    <!-- QRCode.js library -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"></script>
    <!-- Your custom JS -->
    <script src="script.js"></script>

</body>
</html>