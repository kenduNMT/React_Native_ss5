import React from 'react';
import { SafeAreaView, StyleSheet, StatusBar, ScrollView, Text, KeyboardAvoidingView, Platform } from 'react-native';
import BusinessCard from '../components/BusinessCard';
import Counter from '@/components/Counter';
import LikeButton from '@/components/LikeButton';
import LoginForm from '@/components/LoginForm';
import TodoList from '@/components/TodoList';

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Danh Thiếp Nhân Viên</Text>
        
        {/* Business Card 1 */}
        <BusinessCard
          avatarUrl="https://i.pravatar.cc/150?img=12"
          name="Nguyễn Văn An"
          jobTitle="Lập trình viên React Native"
          phone="0123 456 789"
          email="nguyenvanan@email.com"
        />
        
        {/* Business Card 2 */}
        <BusinessCard
          avatarUrl="https://i.pravatar.cc/150?img=45"
          name="Trần Thị Bình"
          jobTitle="UI/UX Designer"
          phone="0987 654 321"
          email="tranthibibh@email.com"
        />
        
        {/* Business Card 3 */}
        <BusinessCard
          avatarUrl="https://i.pravatar.cc/150?img=33"
          name="Lê Hoàng Công"
          jobTitle="Full Stack Developer"
          phone="0369 258 147"
          email="lehoangcong@email.com"
        />
        <Counter />
        <LikeButton />
        <LoginForm />
        <TodoList />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  scrollContent: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  keyboardView: {
    flex: 1,
  },
});