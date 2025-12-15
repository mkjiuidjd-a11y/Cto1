import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Appbar, FAB, Surface, Text } from 'react-native-paper';

interface StudyMateScreenProps {
  navigation?: undefined;
}

const StudyMateScreen: React.FC<StudyMateScreenProps> = ({ navigation: _navigation }) => {
  return (
    <>
      <Appbar.Header>
        <Appbar.Action icon="menu" onPress={() => {}} />
        <Appbar.Content title="Study Mate" />
        <Appbar.Action icon="magnify" onPress={() => {}} />
      </Appbar.Header>
      
      <Surface style={styles.container}>
        <View style={styles.content}>
          <Text variant="headlineMedium" style={styles.title}>
            Study Mate
          </Text>
          <Text variant="bodyLarge" style={styles.subtitle}>
            Your AI-powered study companion for personalized learning
          </Text>
        </View>
        
        <FAB
          icon="chat"
          style={styles.fab}
          onPress={() => {}}
          label="Chat with AI"
        />
      </Surface>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    opacity: 0.7,
    marginBottom: 24,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
});

export default StudyMateScreen;