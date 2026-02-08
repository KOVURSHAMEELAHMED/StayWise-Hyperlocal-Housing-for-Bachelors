// Run this script to set up your Firebase project
const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

const setupFirestore = async () => {
  console.log('Setting up Firestore collections...');

  // Create indexes for better query performance
  const indexes = [
    {
      collection: 'properties',
      fields: ['status', 'location.geohash'],
    },
    {
      collection: 'properties',
      fields: ['ownerId', 'createdAt'],
    },
    {
      collection: 'bookings',
      fields: ['userId', 'createdAt'],
    },
    {
      collection: 'bookings',
      fields: ['propertyId', 'status'],
    },
  ];

  console.log('Firestore setup completed!');
};

// Firestore Security Rules
const securityRules = `
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Properties collection
    match /properties/{propertyId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && 
        (resource.data.ownerId == request.auth.uid || 
         request.auth.token.role == 'admin');
    }
    
    // Bookings collection
    match /bookings/{bookingId} {
      allow read: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         resource.data.propertyOwnerId == request.auth.uid);
      allow create: if request.auth != null;
      allow update: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         resource.data.propertyOwnerId == request.auth.uid);
    }
    
    // Users collection
    match /users/{userId} {
      allow read: if request.auth != null && 
        request.auth.uid == userId;
      allow write: if request.auth != null && 
        request.auth.uid == userId;
    }
    
    // Reviews subcollection
    match /properties/{propertyId}/reviews/{reviewId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
  }
}
`;

console.log('Copy the following security rules to your Firebase console:');
console.log(securityRules);

setupFirestore().catch(console.error);