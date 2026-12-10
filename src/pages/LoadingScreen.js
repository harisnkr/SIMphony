import React from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";

// Shown by App.js while Firebase auth state is being resolved; App.js
// then switches to the App or Auth stack (the old switch-navigator
// behaviour), so this screen no longer navigates itself.
export default class LoadingScreen extends React.Component {
    render() {
        return (
            <View style={styles.container}>
                <Text style = {{color: '#fff'}}>Loading...</Text>
                <ActivityIndicator size="large"></ActivityIndicator>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: '#424242',
    }
});
