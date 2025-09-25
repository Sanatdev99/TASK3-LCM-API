const express = require('express');
const app = express();
const port = 3000;

function isNatural(n) {
  return /^\d+$/.test(n); // Accepts 0 and any non-negative integer
}

function gcd(a, b) {
  while (b !== 0n) {
    [a, b] = [b, a % b];
  }
  return a;
}

function lcm(x, y) {
  if (x === 0n || y === 0n) return 0n; 
  return (x * y) / gcd(x, y);
}

app.get('/sanatabdalov19_gmail_com', (req, res) => {
  const { x, y } = req.query;

  if (!isNatural(x) || !isNatural(y)) {
    return res.send('NaN');
  }

  const a = BigInt(x);
  const b = BigInt(y);

  const result = lcm(a, b);
  res.send(result.toString());
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/sanatabdalov19_gmail_com`);
});
