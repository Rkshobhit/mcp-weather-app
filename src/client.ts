import fetch from 'node-fetch';

async function callGetWeather(city: string) {
  const payload = {
    jsonrpc: '2.0',
    method: 'getWeather',
    params: { city },
    id: 1
  };
  const r = await fetch('http://localhost:3000/json-rpc', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await r.json();
  console.log('Response:', JSON.stringify(data, null, 2));
}

callGetWeather('Mumbai').catch(console.error);
