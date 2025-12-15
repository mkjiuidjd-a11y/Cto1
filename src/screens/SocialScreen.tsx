import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Appbar, FAB, Surface, Text, Card, Avatar, IconButton } from 'react-native-paper';

interface SocialScreenProps {
  navigation?: undefined;
}

const SocialScreen: React.FC<SocialScreenProps> = ({ navigation: _navigation }) => {
  const socialPosts = [
    {
      id: '1',
      user: 'Alex Chen',
      avatar: 'https://via.placeholder.com/40',
      time: '2h ago',
      content: 'Just finished my calculus exam! Feeling confident about the results. 🎉',
      likes: 12,
      comments: 3,
    },
    {
      id: '2',
      user: 'Sarah Johnson',
      avatar: 'https://via.placeholder.com/40',
      time: '4h ago',
      content: 'Looking for a study partner for Organic Chemistry. Anyone interested?',
      likes: 8,
      comments: 7,
    },
  ];

  return (
    <>
      <Appbar.Header>
        <Appbar.Action icon="menu" onPress={() => {}} />
        <Appbar.Content title="Social" />
        <Appbar.Action icon="message" onPress={() => {}} />
      </Appbar.Header>
      
      <Surface style={styles.container}>
        <View style={styles.content}>
          <Text variant="headlineMedium" style={styles.title}>
            Social Feed
          </Text>
          
          {socialPosts.map((post) => (
            <Card key={post.id} style={styles.card}>
              <Card.Content>
                <View style={styles.postHeader}>
                  <Avatar.Image 
                    source={{ uri: post.avatar }} 
                    size={40}
                    style={styles.avatar}
                  />
                  <View style={styles.postInfo}>
                    <Text variant="titleSmall">{post.user}</Text>
                    <Text variant="bodySmall" style={styles.postTime}>
                      {post.time}
                    </Text>
                  </View>
                  <IconButton icon="dots-vertical" size={20} onPress={() => {}} />
                </View>
                
                <Text variant="bodyMedium" style={styles.postContent}>
                  {post.content}
                </Text>
              </Card.Content>
              
              <Card.Actions>
                <IconButton icon="thumb-up-outline" size={20} onPress={() => {}} />
                <Text variant="bodySmall">{post.likes}</Text>
                <IconButton icon="comment-outline" size={20} onPress={() => {}} />
                <Text variant="bodySmall">{post.comments}</Text>
              </Card.Actions>
            </Card>
          ))}
        </View>
        
        <FAB
          icon="create"
          style={styles.fab}
          onPress={() => {}}
          label="Post"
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
  card: {
    marginBottom: 16,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    marginRight: 12,
  },
  postInfo: {
    flex: 1,
  },
  postTime: {
    opacity: 0.6,
  },
  postContent: {
    lineHeight: 22,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
});

export default SocialScreen;