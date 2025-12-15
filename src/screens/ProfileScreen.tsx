import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Appbar, Surface, Text, Avatar, Button, List, Switch, IconButton } from 'react-native-paper';

interface ProfileScreenProps {
  navigation?: undefined;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation: _navigation }) => {
  const [darkMode, setDarkMode] = React.useState(false);
  const [notifications, setNotifications] = React.useState(true);

  return (
    <>
      <Appbar.Header>
        <Appbar.Action icon="menu" onPress={() => {}} />
        <Appbar.Content title="Profile" />
        <Appbar.Action icon="settings" onPress={() => {}} />
      </Appbar.Header>
      
      <Surface style={styles.container}>
        <View style={styles.content}>
          <View style={styles.profileHeader}>
            <Avatar.Image
              source={{ uri: 'https://via.placeholder.com/80' }}
              size={80}
              style={styles.avatar}
            />
            <Text variant="headlineSmall" style={styles.name}>
              John Doe
            </Text>
            <Text variant="bodyLarge" style={styles.email}>
              john.doe@university.edu
            </Text>
            <Button mode="outlined" style={styles.editButton} onPress={() => {}}>
              Edit Profile
            </Button>
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text variant="headlineSmall" style={styles.statNumber}>
                24
              </Text>
              <Text variant="bodySmall" style={styles.statLabel}>
                Study Sessions
              </Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text variant="headlineSmall" style={styles.statNumber}>
                156
              </Text>
              <Text variant="bodySmall" style={styles.statLabel}>
                Questions Asked
              </Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text variant="headlineSmall" style={styles.statNumber}>
                89
              </Text>
              <Text variant="bodySmall" style={styles.statLabel}>
                Answers Given
              </Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text variant="titleLarge" style={styles.sectionTitle}>
              Preferences
            </Text>
            
            <List.Item
              title="Dark Mode"
              description="Toggle between light and dark themes"
              left={(_props) => <List.Icon icon="theme-light-dark" />}
              right={() => (
                <Switch
                  value={darkMode}
                  onValueChange={setDarkMode}
                  style={styles.switch}
                />
              )}
              style={styles.listItem}
            />
            
            <List.Item
              title="Push Notifications"
              description="Get notified about study sessions and messages"
              left={(_props) => <List.Icon icon="bell" />}
              right={() => (
                <Switch
                  value={notifications}
                  onValueChange={setNotifications}
                  style={styles.switch}
                />
              )}
              style={styles.listItem}
            />
          </View>

          <View style={styles.section}>
            <Text variant="titleLarge" style={styles.sectionTitle}>
              Account
            </Text>
            
            <List.Item
              title="Study Streak"
              description="Current streak: 12 days"
              left={(_props) => <List.Icon icon="lightning-bolt" />}
              right={(_props) => (
                <IconButton icon="chevron-right" onPress={() => {}} />
              )}
              style={styles.listItem}
            />
            
            <List.Item
              title="Privacy Settings"
              description="Manage your privacy and data"
              left={(_props) => <List.Icon icon="shield-account" />}
              right={(_props) => (
                <IconButton icon="chevron-right" onPress={() => {}} />
              )}
              style={styles.listItem}
            />
            
            <List.Item
              title="Help & Support"
              description="Get help or contact support"
              left={(_props) => <List.Icon icon="help-circle" />}
              right={(_props) => (
                <IconButton icon="chevron-right" onPress={() => {}} />
              )}
              style={styles.listItem}
            />
            
            <List.Item
              title="Sign Out"
              description="Sign out of your account"
              left={(props) => <List.Icon {...props} icon="logout" />}
              onPress={() => {}}
              style={styles.listItem}
            />
          </View>
        </View>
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
  profileHeader: {
    alignItems: 'center',
    marginBottom: 32,
    paddingTop: 16,
  },
  avatar: {
    marginBottom: 16,
    backgroundColor: '#6750A4',
  },
  name: {
    fontWeight: '600',
    marginBottom: 4,
  },
  email: {
    opacity: 0.7,
    marginBottom: 16,
  },
  editButton: {
    marginTop: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 32,
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontWeight: 'bold',
    color: '#6750A4',
    marginBottom: 4,
  },
  statLabel: {
    textAlign: 'center',
    opacity: 0.7,
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
    marginHorizontal: 16,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 16,
  },
  listItem: {
    marginBottom: 8,
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: 8,
  },
  switch: {
    marginRight: -8,
  },
});

export default ProfileScreen;