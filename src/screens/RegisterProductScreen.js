import React, { useState } from 'react';
import { View, Text, Alert, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useApp } from '../context/AppContext';
import { Button, Input } from '../components/UI';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PackagePlus, Info, Plus, Sparkles, ChevronLeft } from 'lucide-react-native';

export default function RegisterProductScreen() {
  const { registerProduct } = useApp();
  const [form, setForm] = useState({ sku: '', name: '', price: '', quantity: '' });
  const [errors, setErrors] = useState({});

  const handleRegister = () => {
    const newErrors = {};
    if (!form.sku) newErrors.sku = 'SKU is required';
    if (!form.name) newErrors.name = 'Name is required';
    if (!form.price) newErrors.price = 'Price is required';
    else if (isNaN(form.price)) newErrors.price = 'Price must be a number';
    if (!form.quantity) newErrors.quantity = 'Quantity is required';
    else if (isNaN(form.quantity)) newErrors.quantity = 'Quantity must be a number';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const result = registerProduct({
      ...form,
      price: parseFloat(form.price),
      quantity: parseInt(form.quantity, 10),
    });

    if (result.success) {
      Alert.alert('Success', 'Product has been safely added to inventory.');
      setForm({ sku: '', name: '', price: '', quantity: '' });
      setErrors({});
    } else {
      Alert.alert('Error', result.error);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8fafc' }} edges={['top']}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 20 }}>
          <View className="mt-8 mb-12">
            <View className="bg-primary/5 p-5 rounded-[32px] mb-6 border border-primary/10 shadow-lg shadow-primary/10 w-24">
              <PackagePlus size={40} color="#4f46e5" strokeWidth={1} />
            </View>
            <Text className="text-txt text-5xl font-black mb-3 tracking-tighter">Add New Item.</Text>
            <Text className="text-txt-muted text-xl font-medium leading-relaxed pr-8">Define your new inventory product with SKU and pricing details.</Text>
          </View>

          <View className="bg-white rounded-[40px] p-8 border border-slate-100 shadow-2xl shadow-slate-200">
            <View className="flex-row gap-4">
              <Input label="SKU" placeholder="SKU001" value={form.sku} onChangeText={(text) => setForm({ ...form, sku: text })} error={errors.sku} className="flex-1" />
            </View>
            <Input label="Display Name" placeholder="e.g. MacBook Air" value={form.name} onChangeText={(text) => setForm({ ...form, name: text })} error={errors.name} />
            
            <View className="flex-row gap-4">
              <Input label="Price ($)" placeholder="0.00" value={form.price} onChangeText={(text) => setForm({ ...form, price: text })} keyboardType="numeric" error={errors.price} className="flex-1" />
              <Input label="Stock" placeholder="0" value={form.quantity} onChangeText={(text) => setForm({ ...form, quantity: text })} keyboardType="numeric" error={errors.quantity} className="flex-1" />
            </View>
            
            <View className="flex-row items-center bg-slate-50 p-5 rounded-3xl mb-8 mt-2 border border-slate-100">
              <Sparkles size={18} color="#4f46e5" />
              <Text className="text-txt-muted text-xs ml-4 font-bold flex-1">This product will be immediately visible in the inventory list after registration.</Text>
            </View>

            <Button title="Save Product" onPress={handleRegister} className="py-2.5 shadow-2xl shadow-primary/40 rounded-[28px]" />
          </View>

          <View className="mt-12 mb-10 items-center justify-center p-8 bg-white/50 border border-slate-100 rounded-[40px] border-dashed">
             <Info size={24} color="#94a3b8" />
             <Text className="text-txt-muted text-center text-xs mt-4 font-semibold px-4">All product registrations are logged for transaction history and auditing purposes.</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
