import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Appbar, FAB, Surface, Text, List, Chip } from 'react-native-paper';

interface CommunityScreenProps {
  navigation?: undefined;
}

const CommunityScreen: React.FC<CommunityScreenProps> = ({ navigation: _navigation }) => {
  const communities = [
    {
      id: '1',
      name: 'Mathematics',
      description: 'Calculus, Algebra, Statistics discussions',
      members: 1240,
      category: 'STEM',
    },
    {
      id: '2',
      name: 'Computer Science',
      description: 'Programming, Algorithms, AI/ML',
      members: 2150,
      category: 'STEM',
    },
    {
      id: '3',
      name: 'Literature',
      description: 'Poetry, Fiction, Critical Analysis',
      members: 680,
      category: 'Humanities',
    },
    {
      id: '4',
      name: 'Study Tips & Tricks',
      description: 'Share effective study methods and strategies',
      members: 890,
      category: 'General',
    },
  ];

  const categories = ['All', 'STEM', 'Humanities', 'General', 'Arts'];

  return (
    <>
      <Appbar.Header>
        <Appbar.Action icon="menu" onPress={() => {}} />
        <Appbar.Content title="Community" />
        <Appbar.Action icon="magnify" onPress={() => {}} />
      </Appbar.Header>
      
      <Surface style={styles.container}>
        <View style={styles.content}>
          <Text variant="headlineMedium" style={styles.title}>
            Communities
          </Text>
          
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Categories
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories}>
            {categories.map((category) => (
              <Chip
                key={category}
                style={styles.categoryChip}
                mode="outlined"
                selected={category === 'All'}
                onPress={() => {}}
              >
                {category}
              </Chip>
            ))}
          </ScrollView>
          
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Available Communities ({communities.length})
          </Text>
          
          {communities.map((community) => (
            <List.Item
              key={community.id}
              title={community.name}
              description={community.description}
              left={(_props) => <List.Icon icon="account-group" />}
              right={(_props) => (
                <View style={styles.communityInfo}>
                  <Text variant="bodySmall" style={styles.memberCount}>
                    {community.members} members
                  </Text>
                  <Chip style={styles.categoryChip} compact>
                    {community.category}
                  </Chip>
                </View>
              )}
              onPress={() => {}}
              style={styles.listItem}
            />
          ))}
        </View>
        
        <FAB
          icon="plus"
          style={styles.fab}
          onPress={() => {}}
          label="Create Community"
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
  categories: {
    marginBottom: 16,
  },
  categoryChip: {
    marginRight: 8,
  },
  listItem: {
    marginBottom: 8,
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: 8,
  },
  communityInfo: {
    alignItems: 'flex-end',
  },
  memberCount: {
    opacity: 0.7,
    marginBottom: 4,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
});

export default CommunityScreen;