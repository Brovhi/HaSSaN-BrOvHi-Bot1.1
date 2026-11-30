
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>HaSSaN BrOvHi MD BoT</title>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #061b14;
  font-family: Arial, sans-serif;
  color: white;
}

.container {
  width: 90%;
  max-width: 400px;
  padding: 30px;
  text-align: center;
  background: #102a20;
  border: 1px solid #20c987;
  border-radius: 20px;
  box-shadow: 0 0 25px #20c98733;
}

.logo {
  font-size: 45px;
}

h2 {
  color: #20c987;
}

input, button {
  width: 100%;
  padding: 14px;
  margin-top: 15px;
  border: none;
  border-radius: 10px;
  font-size: 15px;
}

input {
  background: #061b14;
  border: 1px solid #20c987;
  color: white;
}

button {
  background: #20c987;
  color: #061b14;
  font-weight: bold;
  cursor: pointer;
}

#result {
  margin-top: 20px;
  overflow-wrap: anywhere;
  color: #20c987;
}

.footer {
  margin-top: 25px;
  font-size: 12px;
  color: #aaa;
}
</style>
</head>

<body>

<div class="container">

  <div class="logo">🤖</div>

  <h2>HaSSaN BrOvHi</h2>
  <h3>MD BoT SESSION PORTAL</h3>

  <p>Welcome to my WhatsApp bot portal!</p>

  <input
    type="text"
    id="number"
    placeholder="Enter WhatsApp number"
  >

  <button onclick="showHelp()">
    GET PAIRING HELP
  </button>

  <div id="result"></div>

  <div class="footer">
    HaSSaN BrOvHi MD BoT © 2026
  </div>

</div>

<script>
function showHelp() {
  const number =
    document.getElementById("number").value.trim();

  const result =
    document.getElementById("result");

  if (!/^\+?[0-9]{8,15}$/.test(number)) {
    result.textContent =
      "Please enter a valid phone number.";
    return;
  }

  result.textContent =
    "Open WhatsApp → Linked Devices → Link with phone number. Generate a pairing code through your own authorized WhatsApp connection.";
}
</script>

</body>
</html>
