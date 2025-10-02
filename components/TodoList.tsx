import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Alert,
} from 'react-native';
import TodoItem from './TodoItem';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

const TodoList = () => {
  // State cho mảng danh sách công việc
  const [todos, setTodos] = useState<Todo[]>([
    { id: '1', text: 'Học React Native', completed: false },
    { id: '2', text: 'Làm bài tập', completed: false },
  ]);

  // State cho TextInput
  const [inputText, setInputText] = useState('');

  // Hàm thêm công việc mới
  const handleAddTodo = () => {
    // Kiểm tra input không rỗng
    if (!inputText.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập nội dung công việc!');
      return;
    }

    // Tạo todo mới
    const newTodo: Todo = {
      id: Date.now().toString(),
      text: inputText.trim(),
      completed: false,
    };

    // Thêm vào đầu mảng
    setTodos([newTodo, ...todos]);

    // Reset input
    setInputText('');
  };

  // Hàm xóa công việc
  const handleDeleteTodo = (id: string) => {
    Alert.alert(
      'Xác nhận xóa',
      'Bạn có chắc muốn xóa công việc này?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => {
            // Lọc bỏ todo có id tương ứng
            setTodos(todos.filter((todo) => todo.id !== id));
          },
        },
      ]
    );
  };

  // Hàm toggle trạng thái completed
  const handleToggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Render một item todo
  const renderTodoItem = ({ item }: { item: Todo }) => (
    <TodoItem
      id={item.id}
      text={item.text}
      completed={item.completed}
      onToggle={handleToggleTodo}
      onDelete={handleDeleteTodo}
    />
  );

  const renderHeader = () => (
    <>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>📝 Todo List</Text>
        <Text style={styles.subtitle}>
          {todos.filter((t) => !t.completed).length} công việc đang chờ
        </Text>
      </View>

      {/* Input Form */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nhập công việc mới..."
          placeholderTextColor="#999"
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={handleAddTodo}
          returnKeyType="done"
        />
        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddTodo}
          activeOpacity={0.7}
        >
          <Text style={styles.addButtonText}>Thêm</Text>
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{todos.length}</Text>
          <Text style={styles.statLabel}>Tổng số</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, styles.statActive]}>
            {todos.filter((t) => !t.completed).length}
          </Text>
          <Text style={styles.statLabel}>Đang làm</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, styles.statCompleted]}>
            {todos.filter((t) => t.completed).length}
          </Text>
          <Text style={styles.statLabel}>Hoàn thành</Text>
        </View>
      </View>
    </>
  );

  // Empty component
  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>🎉</Text>
      <Text style={styles.emptyText}>
        Không có công việc nào!
      </Text>
      <Text style={styles.emptySubtext}>
        Thêm công việc mới để bắt đầu
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={todos}
        renderItem={renderTodoItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        style={styles.flatList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#ffffff',
    },
    flatList: {
      flex: 1,
    },
    listContent: {
      padding: 20,
      flexGrow: 1,
    },
    header: {
      alignItems: 'center',
      marginBottom: 20,
    },
    title: {
      fontSize: 28,
      fontWeight: 'bold',
      color: '#333',
      marginBottom: 5,
    },
    subtitle: {
      fontSize: 14,
      color: '#999',
    },
    inputContainer: {
      flexDirection: 'row',
      marginBottom: 20,
    },
    input: {
      flex: 1,
      height: 50,
      backgroundColor: '#f9f9f9',
      borderRadius: 12,
      paddingHorizontal: 15,
      fontSize: 16,
      color: '#333',
      borderWidth: 1,
      borderColor: '#e0e0e0',
      marginRight: 10,
    },
    addButton: {
      backgroundColor: '#4CAF50',
      borderRadius: 12,
      paddingHorizontal: 25,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: '#4CAF50',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.3,
      shadowRadius: 3.84,
      elevation: 5,
    },
    addButtonText: {
      color: '#ffffff',
      fontSize: 16,
      fontWeight: 'bold',
    },
    statsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginBottom: 20,
      paddingVertical: 15,
      backgroundColor: '#f9f9f9',
      borderRadius: 12,
    },
    statItem: {
      alignItems: 'center',
    },
    statNumber: {
      fontSize: 24,
      fontWeight: 'bold',
      color: '#333',
    },
    statActive: {
      color: '#FF9800',
    },
    statCompleted: {
      color: '#4CAF50',
    },
    statLabel: {
      fontSize: 12,
      color: '#666',
      marginTop: 4,
    },
    emptyContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 60,
      minHeight: 200,
    },
    emptyIcon: {
      fontSize: 64,
      marginBottom: 15,
    },
    emptyText: {
      fontSize: 18,
      fontWeight: 'bold',
      color: '#333',
      marginBottom: 5,
    },
    emptySubtext: {
      fontSize: 14,
      color: '#999',
    },
  });

export default TodoList;