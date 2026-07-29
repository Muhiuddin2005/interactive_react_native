import React, { useState } from 'react';
import type { PropsWithChildren } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  Image,
  Modal,
  FlatList,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

const { width, height } = Dimensions.get('window');

type VideoCardProps = PropsWithChildren<{
  item: VideoItem;
}>;

// Predefined avatar circle colors
const AVATAR_COLORS = ['#6C5CE7', '#00CEC9', '#FF7675', '#FDCB6E', '#E84393'];

export default function VideoCard({ item }: VideoCardProps): React.JSX.Element {
  // Video Interaction States
  const [liked, setLiked] = useState<boolean>(item.isLiked);
  const [likesCount, setLikesCount] = useState<number>(item.likes);
  const [commentsCount, setCommentsCount] = useState<number>(item.comments);

  // Comment Modal States
  const [showComments, setShowComments] = useState<boolean>(false);
  const [commentInput, setCommentInput] = useState<string>('');
  const [comments, setComments] = useState<CommentItem[]>([
    {
      id: 'c1',
      user: 'John',
      text: 'Awesome 🔥',
      avatarColor: '#6C5CE7',
    },
    {
      id: 'c2',
      user: 'Sarah',
      text: 'Love this ❤️',
      avatarColor: '#00CEC9',
    },
  ]);

  const handleLikeToggle = () => {
    if (liked) {
      setLikesCount((prev) => prev - 1);
      setLiked(false);
    } else {
      setLikesCount((prev) => prev + 1);
      setLiked(true);
    }
  };

  const handleAddComment = () => {
    if (!commentInput.trim()) return;

    const randomColor =
      AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];

    const newComment: CommentItem = {
      id: Date.now().toString(),
      user: 'You',
      text: commentInput.trim(),
      avatarColor: randomColor,
    };

    // Immutable state update: place newest comment at index 0
    setComments((prev) => [newComment, ...prev]);
    setCommentsCount((prev) => prev + 1);
    setCommentInput('');
  };

  return (
    <View style={styles.cardContainer}>
      {/* Background Remote Media */}
      <View style={styles.mediaContainer}>
        <Image
          source={{ uri: item.videoUrl }}
          style={styles.fullMedia}
          resizeMode="cover"
        />
      </View>

      {/* Action Overlay Column (Right Side) */}
      <View style={styles.actionColumn}>
        <View style={styles.avatarWrapper}>
          <Image
            source={{ uri: `https://picsum.photos/seed/${item.user}/100` }}
            style={styles.avatarImage}
          />
        </View>

        {/* Like Button */}
        <TouchableOpacity
          activeOpacity={0.7}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          style={styles.actionButton}
          onPress={handleLikeToggle}
        >
          <Text style={styles.actionIcon}>{liked ? '❤️' : '🤍'}</Text>
          <Text style={styles.actionText}>{likesCount}</Text>
        </TouchableOpacity>

        {/* Comment Button (Opens Modal) */}
        <TouchableOpacity
          activeOpacity={0.7}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          style={styles.actionButton}
          onPress={() => setShowComments(true)}
        >
          <Text style={styles.actionIcon}>💬</Text>
          <Text style={styles.actionText}>{commentsCount}</Text>
        </TouchableOpacity>
      </View>

      {/* Info Overlay (Bottom Left) */}
      <View style={styles.bottomOverlay}>
        <Text style={styles.usernameText}>@{item.user}</Text>
        <Text style={styles.descriptionText} numberOfLines={2}>
          {item.description}
        </Text>
      </View>

      {/* TikTok Style Comment Bottom Sheet Modal */}
      <Modal
        visible={showComments}
        animationType="slide"
        transparent
        onRequestClose={() => setShowComments(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.modalOverlay}
        >
          {/* Backdrop Dismiss Area */}
          <TouchableOpacity
            style={styles.backdropTouch}
            activeOpacity={1}
            onPress={() => setShowComments(false)}
          />

          {/* Bottom Sheet Container */}
          <View style={styles.sheetContainer}>
            {/* Sheet Header */}
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>
                Comments ({commentsCount})
              </Text>
              <TouchableOpacity
                hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                onPress={() => setShowComments(false)}
              >
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>

            {/* Comments Scrollable List */}
            <FlatList
              data={comments}
              keyExtractor={(comment) => comment.id}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.listContent}
              renderItem={({ item: comment }) => (
                <View style={styles.commentItem}>
                  {/* Dynamic Letter Avatar */}
                  <View
                    style={[
                      styles.commentAvatar,
                      { backgroundColor: comment.avatarColor },
                    ]}
                  >
                    <Text style={styles.avatarInitial}>
                      {comment.user.charAt(0).toUpperCase()}
                    </Text>
                  </View>

                  {/* Comment Text Content */}
                  <View style={styles.commentTextGroup}>
                    <Text style={styles.commentUser}>{comment.user}</Text>
                    <Text style={styles.commentBody}>{comment.text}</Text>
                  </View>
                </View>
              )}
            />

            {/* Input Bar Footer */}
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.textInput}
                placeholder="Add a comment..."
                placeholderTextColor="#888888"
                value={commentInput}
                onChangeText={setCommentInput}
                multiline={false}
              />
              <TouchableOpacity
                activeOpacity={0.8}
                style={[
                  styles.sendButton,
                  !commentInput.trim() && styles.sendButtonDisabled,
                ]}
                disabled={!commentInput.trim()}
                onPress={handleAddComment}
              >
                <Text style={styles.sendButtonText}>➔</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    width,
    height,
    backgroundColor: '#000000',
    justifyContent: 'flex-end',
  },
  mediaContainer: {
    ...StyleSheet.absoluteFill,
  },
  fullMedia: {
    width: '100%',
    height: '100%',
  },
  actionColumn: {
    position: 'absolute',
    right: 16,
    bottom: 100,
    alignItems: 'center',
  },
  avatarWrapper: {
    marginBottom: 20,
  },
  avatarImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  actionButton: {
    alignItems: 'center',
    marginBottom: 20,
  },
  actionIcon: {
    fontSize: 28,
  },
  actionText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  bottomOverlay: {
    position: 'absolute',
    left: 16,
    bottom: 40,
    right: 80,
    flexShrink: 1,
  },
  usernameText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  descriptionText: {
    color: '#E0E0E0',
    fontSize: 14,
    lineHeight: 18,
  },

  /* Modal & Bottom Sheet Styles */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'flex-end',
  },
  backdropTouch: {
    flex: 1,
  },
  sheetContainer: {
    height: '65%',
    backgroundColor: '#181818',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: Platform.OS === 'ios' ? 24 : 12,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#2A2A2A',
  },
  sheetTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  closeButtonText: {
    color: '#888888',
    fontSize: 18,
    fontWeight: 'bold',
  },
  listContent: {
    paddingVertical: 12,
  },
  commentItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  commentAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarInitial: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  commentTextGroup: {
    flex: 1,
    flexShrink: 1,
  },
  commentUser: {
    color: '#888888',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 2,
  },
  commentBody: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 18,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#2A2A2A',
  },
  textInput: {
    flex: 1,
    backgroundColor: '#262626',
    color: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    marginRight: 10,
  },
  sendButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FF2C55',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#4A4A4A',
  },
  sendButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
