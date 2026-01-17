// Test script to send "Hello This is harsh" message via WebSocket to local server
const WebSocket = require('ws');

console.log('Testing WebSocket connection to local server...');
console.log('Sending message: "Hello This is harsh"');
console.log('');

// Test WebSocket connection
const ws = new WebSocket('ws://localhost:3000/api/chat/websocket');

ws.on('open', function open() {
  console.log('✅ WebSocket connection opened');

  // Send authentication first
  const demoToken = 'guest-token-demo-user-123';
  const authMessage = {
    type: 'AUTH',
    payload: { token: demoToken },
    timestamp: Date.now()
  };

  console.log('🔐 Sending AUTH message with demo token...');
  ws.send(JSON.stringify(authMessage));
});

ws.on('message', function message(data) {
  try {
    const response = JSON.parse(data.toString());
    console.log('📨 Received:', JSON.stringify(response, null, 2));

    if (response.type === 'AUTH' && response.payload?.success === true) {
      console.log('✅ Authentication successful!');
      console.log('User ID:', response.payload.user.id);

      // Now send the requested message
      setTimeout(() => {
        const messageData = {
          type: 'MESSAGE',
          payload: {
            to: 'test-recipient',
            content: 'Hello This is harsh'
          },
          timestamp: Date.now()
        };

        console.log('📤 Sending message: "Hello This is harsh"...');
        ws.send(JSON.stringify(messageData));
      }, 1000);

    } else if (response.type === 'MESSAGE') {
      console.log('✅ Message sent successfully!');
      console.log('Message ID:', response.payload.id);
      console.log('✅ Test completed - message delivered to local WebSocket');
      ws.close(1000, 'Test completed');
    } else if (response.type === 'ERROR') {
      console.log('❌ Error:', response.payload.error);
      ws.close();
    }
  } catch (error) {
    console.error('❌ Error parsing message:', error);
    console.log('Raw data:', data.toString());
  }
});

ws.on('close', function close(code, reason) {
  console.log('🔌 WebSocket connection closed');
  console.log('   Code:', code);
  console.log('   Reason:', reason.toString());
  process.exit(0);
});

ws.on('error', function error(err) {
  console.error('🚨 WebSocket error:', err);
  process.exit(1);
});

// Timeout after 15 seconds
setTimeout(() => {
  console.log('⏰ Test timeout, closing connection...');
  ws.close();
}, 15000);
