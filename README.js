<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HaSSaN BrOvHi Session Generator</title>
    <style>
        body { background-color: #111; color: #fff; font-family: Arial, sans-serif; text-align: center; padding: 50px; }
        h1 { color: #25D366; }
        button { padding: 10px 20px; background: #25D366; color: white; border: none; border-radius: 5px; cursor: pointer; font-size: 16px; }
        #qrCode { margin-top: 20px; }
        #sessionText { margin-top: 20px; background: #333; padding: 15px; border-radius: 5px; word-break: break-all; display: none; }
    </style>
</head>
<body>
    <h1>👑 HaSSaN BrOvHi MD 👑</h1>
    <p>Click the button below to generate your WhatsApp Session ID</p>
    <button onclick="generateSession()">Generate Session</button>
    <div id="qrCode"></div>
    <div id="sessionText"></div>

    <script>
        async function generateSession() {
            document.getElementById('qrCode').innerHTML = 'Loading QR...';
            document.getElementById('sessionText').style.display = 'none';

            const response = await fetch('/api/session');
            const data = await response.json();

            if (data.status === 'qr') {
                document.getElementById('qrCode').innerHTML = `<p>Scan this QR with WhatsApp:</p><img src="${data.qr}" />`;
                // Auto-poll if needed, or just let them scan
            } else if (data.status === 'connected') {
                document.getElementById('qrCode').innerHTML = '<h2 style="color: green;">✅ Connected!</h2>';
                const sessionDiv = document.getElementById('sessionText');
                sessionDiv.style.display = 'block';
                sessionDiv.innerHTML = `<p><strong>Your Session ID:</strong></p><textarea rows="5" style="width:100%;">${data.sessionId}</textarea>`;
            } else {
                document.getElementById('qrCode').innerHTML = 'Error: ' + data.message;
            }
        }
    </script>
</body>
</html>
