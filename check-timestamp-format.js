const admin = require('firebase-admin');
admin.initializeApp({
  credential: admin.credential.applicationDefault(),
  databaseURL: 'https://travel-agent-management-29c27-default-rtdb.firebaseio.com'
});
const db = admin.firestore();

async function checkMessageFormat() {
  try {
    console.log('Checking message format...');
    const snapshot = await db.collection('chat_messages').limit(1).get();
    
    if (!snapshot.empty) {
      const doc = snapshot.docs[0];
      const data = doc.data();
      console.log('Message data structure:');
      console.log('timestamp type:', typeof data.timestamp);
      console.log('timestamp value:', data.timestamp);
      console.log('timestamp keys:', Object.keys(data.timestamp || {}));
      console.log('Full message data:', JSON.stringify(data, null, 2));
    } else {
      console.log('No messages found');
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

checkMessageFormat();