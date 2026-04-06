import React, { useState } from 'react';
import { View, Text, Alert, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useApp } from '../context/AppContext';
import { Button, Input } from '../components/UI';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Mail, Lock, Save, UserCircle } from 'lucide-react-native';

export default function ProfileScreen() {
  const { currentUser, updateUser } = useApp();
  const [form, setForm] = useState({
    fullName: currentUser?.fullName || '',
    email: currentUser?.email || '',
    password: currentUser?.password || '',
  });
  const [errors, setErrors] = useState({});

  const handleUpdate = () => {
    const newErrors = {};
    if (!form.fullName) newErrors.fullName = 'Full name is required';
    if (!form.email) newErrors.email = 'Email is required';
    if (!form.password) newErrors.password = 'Password is required';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const { success } = updateUser(form);
    if (success) {
      Alert.alert('Success', 'Profile updated successfully!');
      setErrors({});
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8fafc' }} edges={['top']}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 20 }}>
          <View className="mt-8 mb-12 items-center">
            <View className="bg-primary/5 p-6 rounded-[50px] mb-6 border border-primary/10 shadow-xl shadow-primary/10">
              <UserCircle size={80} color="#4f46e5" strokeWidth={1} />
            </View>
            <Text className="text-txt text-4xl font-black mb-2 tracking-tighter">My Profile</Text>
            <Text className="text-txt-muted text-lg font-medium">Manage your personal information.</Text>
          </View>

          <View className="bg-white rounded-[40px] p-8 border border-slate-100 shadow-2xl shadow-slate-200">
            <Input
              label="Full Name"
              placeholder="Full Name"
              value={form.fullName}
              onChangeText={(text) => setForm({ ...form, fullName: text })}
              error={errors.fullName}
            />
            <Input
              label="Email Address"
              placeholder="Email Address"
              value={form.email}
              onChangeText={(text) => setForm({ ...form, email: text })}
              keyboardType="email-address"
              error={errors.email}
            />
            <Input
              label="New Password"
              placeholder="••••••••"
              value={form.password}
              onChangeText={(text) => setForm({ ...form, password: text })}
              secureTextEntry
              error={errors.password}
            />

            <Button 
              title="Save Profile" 
              onPress={handleUpdate} 
              className="mt-6 py-4 rounded-[28px] shadow-2xl shadow-primary/30"
            />
          </View>

          <View className="mt-10 p-6 bg-slate-50 rounded-3xl border border-slate-100 items-center">
            <Text className="text-txt-muted text-xs font-bold text-center">Your data is kept local and never shared with external services.</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
