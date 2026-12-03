import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import {
    createNativeStackNavigator,
    NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

type RootStackParamList = {
    Light: undefined;
    Dark: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

type ScreenProps = {
    navigation: NativeStackNavigationProp<RootStackParamList, 'Light' | 'Dark'>;
};

function LightScreen({ navigation }: ScreenProps) {
    return (
        <View style={styles.light}>
            <Text style={styles.lightText}>
                White background — status bar icons must be DARK (statusBarStyle: 'dark')
            </Text>
            <Button title="Go to dark screen" onPress={() => navigation.navigate('Dark')} />
        </View>
    );
}

function DarkScreen({ navigation }: ScreenProps) {
    return (
        <View style={styles.dark}>
            <Text style={styles.darkText}>
                Black background — status bar icons must be LIGHT/white (statusBarStyle: 'light')
            </Text>
            <Button title="Back" onPress={() => navigation.goBack()} />
        </View>
    );
}

export default function App() {
    return (
        <SafeAreaProvider>
            <NavigationContainer>
                <Stack.Navigator initialRouteName="Light">
                    <Stack.Screen
                        name="Light"
                        component={LightScreen}
                        options={{ headerShown: false, statusBarStyle: 'dark' }}
                    />
                    <Stack.Screen
                        name="Dark"
                        component={DarkScreen}
                        options={{ headerShown: false, statusBarStyle: 'light' }}
                    />
                </Stack.Navigator>
            </NavigationContainer>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    light: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#ffffff',
        padding: 24,
    },
    lightText: {
        color: '#111111',
        textAlign: 'center',
        marginBottom: 16,
    },
    dark: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#000000',
        padding: 24,
    },
    darkText: {
        color: '#ffffff',
        textAlign: 'center',
        marginBottom: 16,
    },
});
