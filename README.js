app.post('/api/pairing', async (req, res) => {
  const number = String(req.body.number || '').replace(/\D/g, '');
  if (!/^[1-9]\d{7,14}$/.test(number)) {
    return res.status(400).json({ error: 'Invalid international phone number' });
  }

  if (!global.pairingSocket) {
    return res.status(503).json({ error: 'Pairing service is not ready' });
  }

  try {
    const code = await global.pairingSocket.requestPairingCode(number);
    res.json({ code });
  } catch (error) {
    res.status(500).json({ error: 'Could not generate pairing code' });
  }
});
