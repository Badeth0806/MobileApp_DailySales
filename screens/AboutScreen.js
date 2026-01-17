import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={{ alignItems: 'center' }}>
     
      <Image
        source={{ uri: 'https://static.vecteezy.com/system/resources/previews/027/390/258/non_2x/pink-color-letter-d-logo-and-icon-for-breast-cancer-awareness-month-vector.jpg' }} 
        style={styles.logo}
      />

      
      <Text style={styles.title}>About 🌸</Text>
      <Text style={styles.subtitle}>Application Information</Text>

      <View style={styles.card}>
        <Text style={styles.cardText}>
          This application is designed to help users manage daily sales efficiently
          with a simple and user-friendly interface. 💖
        </Text>
      </View>

     
      <View style={styles.card}>
        <Text style={styles.cardText}>
          Version: 1.0.0{'\n'}
          Developed for easy tracking and organization. 📊
        </Text>
      </View>

      
      <View style={styles.card}>
        <Text style={styles.cardText}>
          Developed by: Jeann Lace{'\n'}
          Contact: jeann@example.com ✉️
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffe4ec',
    padding: 20,
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#ec407a',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#c2185b',
    textAlign: 'center',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#ad1457',
    textAlign: 'center',
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#fff',
    width: '100%',
    padding: 20,
    borderRadius: 18,
    marginBottom: 20,
    borderColor: '#f8bbd0',
    borderWidth: 1,
    shadowColor: '#c2185b',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  cardText: {
    fontSize: 16,
    color: '#880e4f',
    textAlign: 'center',
    lineHeight: 24,
  },
});
