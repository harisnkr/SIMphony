import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoadingScreen from "./src/pages/LoadingScreen";
import LoginScreen from "./src/pages/LoginScreen";
import RegisterScreen from "./src/pages/RegisterScreen";
import HomeScreen from "./src/pages/HomeScreen";
import MaterialsScreen from "./src/pages/MaterialsScreen";
import Profile from "./src/pages/Profile";
import ForgetPassword from "./src/pages/ForgetPassword";

import firebase from './src/firebase';

var firebaseConfig = {
  apiKey: "REDACTED",
  authDomain: "simphony-a4223.firebaseapp.com",
  databaseURL: "https://simphony-a4223.firebaseio.com",
  projectId: "simphony-a4223",
  storageBucket: "simphony-a4223.appspot.com",
  messagingSenderId: "752055305764",
  appId: "1:752055305764:web:19e8c3a3958bc7048b3ab1"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const Stack = createNativeStackNavigator();
const AuthStackNav = createNativeStackNavigator();

// Equivalent of the old react-navigation v4 AuthStack.
function AuthStack() {
  return (
    <AuthStackNav.Navigator screenOptions={{ headerShown: false }}>
      <AuthStackNav.Screen name="Login" component={LoginScreen} />
      <AuthStackNav.Screen name="ForgetPassword" component={ForgetPassword} />
      <AuthStackNav.Screen name="Register" component={RegisterScreen} />
      <AuthStackNav.Screen name="Materials" component={MaterialsScreen} />
      <AuthStackNav.Screen name="Profile" component={Profile} />
    </AuthStackNav.Navigator>
  );
}

// React Navigation v5+ removed the switch navigator; its behaviour
// (Loading -> App when signed in, Loading -> Auth when signed out) is
// reproduced by switching the root stack on Firebase auth state.
export default function App() {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = firebase.auth().onAuthStateChanged(u => {
      setUser(u);
      setInitializing(false);
    });
    return unsubscribe;
  }, []);

  if (initializing) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <Stack.Screen name="App" component={HomeScreen} />
        ) : (
          <Stack.Screen name="Auth" component={AuthStack} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
