
import { SafeAreaView, StyleSheet } from 'react-native';
//safe area in my code appear with line on it but its work
import { WebView } from 'react-native-webview'; 
export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <WebView
        source={{ uri: 'https://www.google.com' }}
        style={styles.webview}
      />
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1, },
  webview: {
    flex: 1,
  },
});
