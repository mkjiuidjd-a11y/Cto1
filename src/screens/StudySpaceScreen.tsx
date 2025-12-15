import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Appbar, FAB, Surface, Text, Card, Button } from 'react-native-paper';

interface StudySpaceScreenProps {
  navigation?: undefined;
}

const StudySpaceScreen: React.FC<StudySpaceScreenProps> = ({ navigation: _navigation }) => {
  const activeSessions = [
    { id: '1', title: 'Math 101 - Calculus', members: 4, subject: 'Mathematics' },
    { id: '2', title: 'Physics Study Group', members: 2, subject: 'Physics' },
  ];

  return (
    <>
      <Appbar.Header>
        <Appbar.Action icon="menu" onPress={() => {}} />
        <Appbar.Content title="Study Space" />
        <Appbar.Action icon="plus" onPress={() => {}} />
      </Appbar.Header>
      
      <Surface style={styles.container}>
        <View style={styles.content}>
          <Text variant="headlineMedium" style={styles.title}>
            Study Spaces
          </Text>
          
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Active Sessions ({activeSessions.length})
          </Text>
          
          {activeSessions.map((session) => (
            <Card key={session.id} style={styles.card} onPress={() => {}}>
              <Card.Content>
                <Text variant="titleMedium">{session.title}</Text>
                <Text variant="bodyMedium" style={styles.cardSubtitle}>
                  {session.subject} • {session.members} members
                </Text>
              </Card.Content>
              <Card.Actions>
                <Button onPress={() => {}}>Join</Button>
                <Button onPress={() => {}}>View</Button>
              </Card.Actions>
            </Card>
          ))}
        </View>
        
        <FAB
          icon="group-add"
          style={styles.fab}
          onPress={() => {}}
          label="Create Space"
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
  },
  title: {
    marginBottom: 24,
    textAlign: 'center',
  },
  sectionTitle: {
    marginBottom: 12,
    fontWeight: '600',
  },
  card: {
    marginBottom: 12,
  },
  cardSubtitle: {
    opacity: 0.7,
    marginTop: 4,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
});

export default StudySpaceScreen;