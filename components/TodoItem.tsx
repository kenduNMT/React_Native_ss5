import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface TodoItemProps {
  id: string;
  text: string;
  completed: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TodoItem = ({ id, text, completed, onToggle, onDelete }: TodoItemProps) => {
  return (
    <View style={styles.todoItem}>
      {/* Checkbox - gọi hàm onToggle từ props */}
      <TouchableOpacity
        style={styles.checkbox}
        onPress={() => onToggle(id)}
      >
        <Text style={styles.checkboxIcon}>
          {completed ? '✅' : '⬜'}
        </Text>
      </TouchableOpacity>

      {/* Text công việc */}
      <Text
        style={[
          styles.todoText,
          completed && styles.todoTextCompleted,
        ]}
      >
        {text}
      </Text>

      {/* Nút xóa - gọi hàm onDelete từ props */}
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(id)}
      >
        <Text style={styles.deleteButtonText}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  checkbox: {
    marginRight: 12,
  },
  checkboxIcon: {
    fontSize: 24,
  },
  todoText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  todoTextCompleted: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  deleteButton: {
    padding: 5,
  },
  deleteButtonText: {
    fontSize: 20,
  },
});

export default TodoItem;