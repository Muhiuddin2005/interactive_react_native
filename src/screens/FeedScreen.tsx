import React, { useContext, useState } from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  Dimensions,
  TouchableOpacity,
  Text,
} from 'react-native';
import VideoCard from '../components/VideoCard';
import { AuthContext } from '../services/AuthContext';
import type { FeedScreenProps } from '../routes/types';

const { height } = Dimensions.get('window');

const DUMMY_FEED: VideoItem[] = [
  {
    id: 'v1',
    videoUrl: 'https://picsum.photos/seed/tiktok1/800/1400',
    user: 'dance_pro',
    description: 'New viral dance challenge! 🔥 Try this out #dance #trending',
    likes: 1240,
    comments: 89,
    isLiked: false,
  },
  {
    id: 'v2',
    videoUrl: 'https://picsum.photos/seed/tiktok2/800/1400',
    user: 'code_wizard',
    description: 'Building a TikTok clone in React Native from scratch 🚀 #coding',
    likes: 3420,
    comments: 210,
    isLiked: true,
  },
  {
    id: 'v3',
    videoUrl: 'https://picsum.photos/seed/tiktok3/800/1400',
    user: 'travel_bug',
    description: 'Sunset views in Bali, Indonesia 🌅✨ #travel #nature',
    likes: 890,
    comments: 45,
    isLiked: false,
  },
];

export default function FeedScreen({}: FeedScreenProps): React.JSX.Element {
  const [feedData] = useState<VideoItem[]>(DUMMY_FEED);
  const { authService, setIsLoggedIn } = useContext(AuthContext);

  const handleLogout = async () => {
    await authService.logout();
    setIsLoggedIn(false);
  };

  return (
    <View style={styles.container}>
      {/* Header Overlay */}
      <View style={styles.topHeader}>
        <Text style={styles.headerTitle}>Following | For You</Text>
        <TouchableOpacity
          activeOpacity={0.7}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          onPress={handleLogout}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Vertical TikTok Scroll Feed */}
      <FlatList
        data={feedData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <VideoCard item={item} />}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={height}
        snapToAlignment="start"
        decelerationRate="fast"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  topHeader: {
    position: 'absolute',
    top: 50,
    left: 20,
    right: 20,
    zIndex: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  logoutText: {
    color: '#FF2C55',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
