const admin = require('firebase-admin');

// Initialize Firebase Admin SDK using application default credentials
// This will work if you're authenticated with Firebase CLI
admin.initializeApp({
  credential: admin.credential.applicationDefault(),
  databaseURL: "https://travel-agent-management-29c27-default-rtdb.firebaseio.com"
});

const db = admin.firestore();

async function testFirebaseConnection() {
  try {
    console.log('Testing Firebase connection...');
    
    // Test reading from a collection
    const usersRef = db.collection('users');
    const snapshot = await usersRef.limit(1).get();
    
    if (snapshot.empty) {
      console.log('✓ Firebase connection successful (no users found)');
    } else {
      console.log('✓ Firebase connection successful');
      snapshot.forEach(doc => {
        console.log(`Found user: ${doc.id} => ${JSON.stringify(doc.data())}`);
      });
    }
    
    // Test writing a test message
    const testMessage = {
      from_user_id: 'test-user-1',
      to_user_id: 'test-user-2',
      content: 'Test message from connection test',
      timestamp: admin.firestore.FieldValue.serverTimestamp(),
      status: 'sent'
    };
    
    const messageId = 'test-message-' + Date.now();
    await db.collection('chat_messages').doc(messageId).set(testMessage);
    console.log('✓ Test message written to Firestore');
    
    // Read the test message back
    const messageDoc = await db.collection('chat_messages').doc(messageId).get();
    if (messageDoc.exists) {
      console.log('✓ Test message read back successfully');
      console.log('Message data:', messageDoc.data());
    }
    
    // Clean up test message
    await db.collection('chat_messages').doc(messageId).delete();
    console.log('✓ Test message cleaned up');
    
    console.log('\n🎉 Firebase connection test completed successfully!');
    
  } catch (error) {
    console.error('❌ Firebase connection test failed:', error);
    console.error('This might be due to missing authentication. Try running:');
    console.error('  firebase login');
    console.error('  gcloud auth application-default login');
  } finally {
    process.exit(0);
  }
}

testFirebaseConnection();
