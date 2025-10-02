import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

interface BusinessCardProps {
  avatarUrl: string;
  name: string;
  jobTitle: string;
  phone: string;
  email: string;
}

const BusinessCard = ({ avatarUrl, name, jobTitle, phone, email }: BusinessCardProps) => {
  return (
    <View style={styles.card}>
      {/* Avatar Image */}
      <Image
        source={{ uri: avatarUrl }}
        style={styles.avatar}
      />
      
      {/* Name */}
      <Text style={styles.name}>{name}</Text>
      
      {/* Job Title */}
      <Text style={styles.jobTitle}>{jobTitle}</Text>
      
      {/* Divider */}
      <View style={styles.divider} />
      
      {/* Contact Information */}
      <View style={styles.contactContainer}>
        <Text style={styles.contactLabel}>📞 Điện thoại:</Text>
        <Text style={styles.contactInfo}>{phone}</Text>
      </View>
      
      <View style={styles.contactContainer}>
        <Text style={styles.contactLabel}>✉️ Email:</Text>
        <Text style={styles.contactInfo}>{email}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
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
    maxWidth: 350,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    marginVertical: 10,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#4CAF50',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  jobTitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    fontStyle: 'italic',
    textAlign: 'center',
  },
  divider: {
    width: '80%',
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 15,
  },
  contactContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
    width: '100%',
  },
  contactLabel: {
    fontSize: 14,
    color: '#555',
    fontWeight: '600',
    marginRight: 8,
  },
  contactInfo: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
});

export default BusinessCard;