import React from "react";
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import MaterialsScreen from "./MaterialsScreen";
import PTimetable from "./PTimetable";
import Profile from "./Profile";

const Tab = createBottomTabNavigator();

// Replaces react-navigation-material-bottom-tabs (react-navigation v4,
// unmaintained for React Navigation v7): same three tabs, same order,
// same green bar and tint colours, using the supported bottom-tabs
// navigator. (The old file also imported a non-existent ./AboutThisApp
// module that was never routed to; that dangling import is dropped.)
export default function HomeScreen() {
    return (
        <Tab.Navigator
            initialRouteName="Profile"
            screenOptions={{
                headerShown: false,
                tabBarStyle: { backgroundColor: '#009862' },
                tabBarActiveTintColor: '#f0edf6',
                tabBarInactiveTintColor: '#004a2f',
            }}
        >
            <Tab.Screen
                name="Timetable"
                component={PTimetable}
                options={{
                    tabBarLabel: 'Timetable',
                    tabBarIcon: ({ color }) => (
                        <Ionicons name="calendar" color={color} size={24} />
                    ),
                }}
            />
            <Tab.Screen
                name="Materials"
                component={MaterialsScreen}
                options={{
                    tabBarLabel: 'Materials',
                    tabBarIcon: ({ color }) => (
                        <Ionicons name="newspaper" color={color} size={24} />
                    ),
                }}
            />
            <Tab.Screen
                name="Profile"
                component={Profile}
                options={{
                    tabBarLabel: 'Profile',
                    tabBarIcon: ({ color }) => (
                        <Ionicons name="person" color={color} size={24} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
}
