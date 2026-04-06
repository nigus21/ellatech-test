import React, { useState } from 'react';
import { View, Text, Alert, Image, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useApp } from '../context/AppContext';
import { Button, Input } from '../components/UI';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowRight, UserPlus, Heart, Sparkles } from 'lucide-react-native';

export default function RegisterUserScreen() {
  const { registerUser } = useApp();
  const [form, setForm] = useState({ fullName: '', email: '', password: '' });
  const [errors, setErrors] = useState({});

  const handleRegister = () => {
    const newErrors = {};
    if (!form.fullName) newErrors.fullName = 'Full name is required';
    if (!form.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Email is invalid';
    if (!form.password) newErrors.password = 'Password is required';
    else if (form.password.length < 6) newErrors.password = 'Password must be at least 6 characters';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const result = registerUser(form);
    if (result.success) {
      Alert.alert('Welcome!', `Glad to have you with us, ${form.fullName}!`);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8fafc' }} edges={['top']}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 40 }}>
          <View className="mt-12 mb-12 items-center">
             <View className="bg-primary/5 p-6 rounded-[40px] mb-8 border border-primary/10 shadow-2xl shadow-primary/20">
                <UserPlus size={48} color="#4f46e5" strokeWidth={1} />
             </View>
            <Text className="text-txt text-5xl font-black mb-3 tracking-tighter text-center">Hello there.</Text>
            <Text className="text-txt-muted text-xl font-medium text-center leading-relaxed">Let's set up your profile to start managing inventory.</Text>
          </View>

          <View className="bg-white rounded-[40px] p-8 border border-slate-100 shadow-2xl shadow-slate-200">
            <Input
              label="Full Legal Name"
              placeholder="e.g. John Wick"
              value={form.fullName}
              onChangeText={(text) => setForm({ ...form, fullName: text })}
              error={errors.fullName}
            />
            <Input
              label="Work Email Address"
              placeholder="john@ellatech.com"
              value={form.email}
              onChangeText={(text) => setForm({ ...form, email: text })}
              keyboardType="email-address"
              error={errors.email}
            />
            <Input
              label="Secure Password"
              placeholder="••••••••"
              value={form.password}
              onChangeText={(text) => setForm({ ...form, password: text })}
              secureTextEntry
              error={errors.password}
            />
            
            <View className="flex-row items-center bg-slate-50 p-4 rounded-2xl mb-8 border border-slate-100">
              <Sparkles size={18} color="#4f46e5" />
              <Text className="text-txt-muted text-xs ml-3 font-semibold flex-1 leading-4">Your registration helps us customize your management dashboard experience.</Text>
            </View>

            <Button 
              title="Create My Account" 
              onPress={handleRegister} 
              className="py-1 shadow-2xl shadow-primary/40 rounded-[28px]"
            />
          </View>

          <View className="flex-row justify-center items-center mt-12 opacity-40">
             <Text className="text-txt-muted text-xs font-black uppercase tracking-widest mr-2">Powered by</Text>
             <Text className="text-primary text-xs font-black tracking-tighter uppercase">Ellatech</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
