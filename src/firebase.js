// Firebase JS SDK v13, using the compat layer so the app's existing
// namespaced API calls (firebase.auth(), firebase.database(), ...)
// keep working unchanged after the upgrade from firebase 7.x.
// The config itself lives in App.js, as before.
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/database';

export default firebase;
