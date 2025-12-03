import "./global.css";
import { View, Text, Pressable } from "react-native";
import { HeroUINativeProvider, useToast } from "heroui-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

function HomeScreen() {
    const { toast } = useToast();

    const showToast = () => {
        toast.show({
            label: "Test Toast",
            description: "This should work but crashes",
            variant: "success",
        });
    };

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#000" }}>
            <Text style={{ color: "#fff", marginBottom: 20 }}>HeroUI Toast Repro</Text>
            <Pressable
                onPress={showToast}
                style={{ backgroundColor: "#f97316", padding: 16, borderRadius: 8 }}
            >
                <Text style={{ color: "#fff", fontWeight: "bold" }}>Show Toast</Text>
            </Pressable>
        </View>
    );
}

export default function App() {
    return (
        <SafeAreaProvider>
            <GestureHandlerRootView style={{ flex: 1 }}>
                <HeroUINativeProvider>
                    <HomeScreen />
                </HeroUINativeProvider>
            </GestureHandlerRootView>
        </SafeAreaProvider>
    );
}
