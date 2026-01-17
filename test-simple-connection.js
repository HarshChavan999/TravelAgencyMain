// Simple test to check if WebSocket connection works at all
const WebSocket = require('ws');

console.log('Testing simple WebSocket connection...');

const ws = new WebSocket('wss://travel-agency-backend-j6kdth6uzq-el.a.run.app/api/chat/websocket');

ws.on('open', function open() {
  console.log('✅ WebSocket connection opened - server is accepting connections');
  console.log('Keeping connection open for 5 seconds...');

  // Close after 5 seconds to test
  setTimeout(() => {
    ws.close(1000, 'Test completed');
  }, 5000);
});

ws.on('message', function message(data) {
  console.log('📨 Unexpected message received:', data.toString());
});

ws.on('close', function close(code, reason) {
  console.log('🔌 WebSocket connection closed');
  console.log('   Code:', code);
  console.log('   Reason:', reason.toString());
});

ws.on('error', function error(err) {
  console.error('🚨 WebSocket error:', err);
});
