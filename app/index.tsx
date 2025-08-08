import React, { useRef, useState } from "react";
import {
  Dimensions,
  RefreshControl,
  // SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

export default function Page() {
  const [refreshing, setRefreshing] = useState(false);
  const webviewRef = useRef<WebView>(null);

  const onRefresh = () => {
    setRefreshing(true);
    webviewRef.current?.reload();
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  return (
    <SafeAreaView>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={["#A500E6"]}
            tintColor="#A500E6"
          />
        }
      >
        <View style={styles.webviewWrapper}>
          <WebView
            ref={webviewRef}
            source={{ uri: "https://adidebdas.cloud/" }}
            style={styles.webview}
            javaScriptEnabled
            domStorageEnabled
            startInLoadingState
            scalesPageToFit
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export const screenOptions = {
  title: "",
  headerShown: false,
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F5F5F5", // Light background
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 12,
    paddingVertical: 16,
  },
  webviewWrapper: {
    flex: 1,
    borderRadius: 12,
    overflow: "hidden",
    height: Dimensions.get("window").height - 100, // Leave some space for padding
    backgroundColor: "#ffffff", // white background inside container
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  webview: {
    flex: 1,
  },
});
