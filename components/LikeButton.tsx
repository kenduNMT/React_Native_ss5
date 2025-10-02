import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';

const LikeButton = () => {
  // State boolean để quản lý trạng thái like
  const [isLiked, setIsLiked] = useState(false);
  const [scaleValue] = useState(new Animated.Value(1));

  // Hàm toggle trạng thái like
  const handleToggleLike = () => {
    // Tạo hiệu ứng animation khi nhấn
    Animated.sequence([
      Animated.timing(scaleValue, {
        toValue: 0.8,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleValue, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    // Toggle state
    setIsLiked(!isLiked);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Nút Thích</Text>
        <Text style={styles.subtitle}>Nhấn để thay đổi trạng thái</Text>

        {/* Like Button với styling có điều kiện */}
        <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
          <TouchableOpacity
            style={[
              styles.button,
              isLiked ? styles.buttonLiked : styles.buttonDefault,
            ]}
            onPress={handleToggleLike}
            activeOpacity={0.7}
          >
            {/* Icon Heart */}
            <Text style={styles.icon}>
              {isLiked ? '❤️' : '🤍'}
            </Text>
            
            {/* Text có điều kiện */}
            <Text
              style={[
                styles.buttonText,
                isLiked ? styles.textLiked : styles.textDefault,
              ]}
            >
              {isLiked ? 'Đã thích' : 'Thích'}
            </Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Hiển thị trạng thái */}
        <View style={styles.statusContainer}>
          <Text style={styles.statusLabel}>Trạng thái:</Text>
          <Text
            style={[
              styles.statusText,
              isLiked ? styles.statusLiked : styles.statusDefault,
            ]}
          >
            {isLiked ? '✓ Đã thích' : '○ Chưa thích'}
          </Text>
        </View>

        {/* Thông tin bổ sung */}
        <Text style={styles.infoText}>
          {isLiked
            ? '🎉 Cảm ơn bạn đã thích!'
            : '💡 Nhấn nút để bày tỏ sự yêu thích'}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
    width: '100%',
    maxWidth: 400,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#999',
    marginBottom: 30,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 30,
    minWidth: 200,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonDefault: {
    backgroundColor: '#9e9e9e',
  },
  buttonLiked: {
    backgroundColor: '#2196F3',
  },
  icon: {
    fontSize: 28,
    marginRight: 10,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  textDefault: {
    color: '#ffffff',
  },
  textLiked: {
    color: '#ffffff',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 15,
  },
  statusLabel: {
    fontSize: 16,
    color: '#666',
    marginRight: 8,
  },
  statusText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  statusDefault: {
    color: '#9e9e9e',
  },
  statusLiked: {
    color: '#2196F3',
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
    textAlign: 'center',
  },
});

export default LikeButton;