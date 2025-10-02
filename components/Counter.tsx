import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const Counter = () => {
  // Khởi tạo state với useState hook
  const [count, setCount] = useState(0);

  // Hàm xử lý khi nhấn nút Tăng
  const handleIncrease = () => {
    setCount(count + 1);
  };

  // Hàm xử lý khi nhấn nút Giảm
  const handleDecrease = () => {
    setCount(count - 1);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Bộ Đếm Số</Text>
        
        {/* Hiển thị số đếm */}
        <View style={styles.countContainer}>
          <Text style={styles.countText}>{count}</Text>
        </View>

        {/* Các nút điều khiển */}
        <View style={styles.buttonContainer}>
          {/* Nút Giảm */}
          <TouchableOpacity 
            style={[styles.button, styles.decreaseButton]}
            onPress={handleDecrease}
          >
            <Text style={styles.buttonText}>−</Text>
            <Text style={styles.buttonLabel}>Giảm</Text>
          </TouchableOpacity>

          {/* Nút Tăng */}
          <TouchableOpacity 
            style={[styles.button, styles.increaseButton]}
            onPress={handleIncrease}
          >
            <Text style={styles.buttonText}>+</Text>
            <Text style={styles.buttonLabel}>Tăng</Text>
          </TouchableOpacity>
        </View>

        {/* Hiển thị trạng thái số */}
        <Text style={styles.statusText}>
          {count === 0 ? 'Số đếm đang ở mức ban đầu' : 
           count > 0 ? `Đã tăng ${count} lần` : 
           `Đã giảm ${Math.abs(count)} lần`}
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 30,
  },
  countContainer: {
    backgroundColor: '#f0f0f0',
    borderRadius: 15,
    paddingVertical: 30,
    paddingHorizontal: 60,
    marginBottom: 30,
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  countText: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 20,
  },
  button: {
    flex: 1,
    paddingVertical: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  decreaseButton: {
    backgroundColor: '#f44336',
  },
  increaseButton: {
    backgroundColor: '#4CAF50',
  },
  buttonText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  statusText: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
    textAlign: 'center',
  },
});

export default Counter;