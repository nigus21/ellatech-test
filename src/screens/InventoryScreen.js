import React, { useState } from 'react';
import { View, Text, FlatList, Modal, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import { Button, Input } from '../components/UI';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus, Minus, Package, Clock, Hash, Edit3, X, ChevronRight } from 'lucide-react-native';

export default function InventoryScreen() {
  const { products, adjustStock, updateProduct } = useApp();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [editProduct, setEditProduct] = useState(null);
  const [adjustment, setAdjustment] = useState('');
  const [search, setSearch] = useState('');

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.sku.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdjustStock = () => {
    if (!adjustment || isNaN(adjustment)) {
      Alert.alert('Invalid', 'Enter a valid number');
      return;
    }
    const { success, error } = adjustStock(selectedProduct.sku, parseInt(adjustment, 10));
    if (success) {
      setSelectedProduct(null);
      setAdjustment('');
    } else {
      Alert.alert('Error', error);
    }
  };

  const handleUpdateProduct = () => {
    const { success } = updateProduct(editProduct.sku, {
      name: editProduct.name,
      price: parseFloat(editProduct.price),
    });
    if (success) {
      setEditProduct(null);
      Alert.alert('Success', 'Product updated');
    }
  };

  const renderProduct = ({ item }) => (
    <View className="bg-surface rounded-3xl p-5 mb-4 border border-slate-100 shadow-sm">
      <View className="flex-row items-start justify-between mb-4">
        <View className="flex-row items-center flex-1">
          <View className="bg-primary/5 p-4 rounded-2xl mr-4 border border-primary/10">
            <Package size={28} color="#4f46e5" strokeWidth={1.5} />
          </View>
          <View className="flex-1">
            <Text className="text-txt text-xl font-bold mb-1" numberOfLines={1}>{item.name}</Text>
            <View className="flex-row items-center">
              <Hash size={12} color="#64748b" />
              <Text className="text-txt-muted text-xs ml-1 font-semibold tracking-wider uppercase">{item.sku}</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity 
          onPress={() => setEditProduct({ ...item, price: item.price.toString() })}
          className="bg-slate-50 p-3 rounded-2xl border border-slate-100"
        >
          <Edit3 size={18} color="#64748b" />
        </TouchableOpacity>
      </View>

      <View className="flex-row justify-between items-end">
        <View>
          <Text className="text-txt-muted text-[10px] font-bold uppercase tracking-widest mb-1 pl-0.5">Inventory</Text>
          <Text className="text-txt text-3xl font-black">{item.quantity}</Text>
        </View>
        <TouchableOpacity 
          onPress={() => setSelectedProduct(item)}
          className="bg-primary px-5 py-3 rounded-2xl flex-row items-center shadow-lg shadow-primary/30"
        >
          <Text className="text-white font-bold text-sm mr-1">Update Stock</Text>
          <ChevronRight size={14} color="#fff" strokeWidth={3} />
        </TouchableOpacity>
      </View>

      <View className="h-[1px] bg-slate-50 my-5" />

      <View className="flex-row justify-between items-center px-1">
        <View className="flex-row items-center">
          <Clock size={12} color="#64748b" />
          <Text className="text-txt-muted text-xs ml-1.5 font-medium underline underline-offset-4 decoration-slate-200">
            {new Date(item.lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>
        <View className="bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
           <Text className="text-emerald-600 text-xs font-bold">${item.price.toFixed(2)}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8fafc' }} className="px-6" edges={['top']}>
      <View className="mb-4">
        <Input 
          placeholder="Search product name or SKU..." 
          value={search} 
          onChangeText={setSearch}
        />
      </View>
      <FlatList
        data={filteredProducts}
        renderItem={renderProduct}
        keyExtractor={(item) => item.sku}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 10 }}
        ListEmptyComponent={
          <View className="items-center justify-center pt-20">
            <View className="bg-white p-10 rounded-[40px] mb-6 shadow-2xl shadow-slate-200">
              <Package size={80} color="#e2e8f0" strokeWidth={1} />
            </View>
            <Text className="text-txt text-xl font-bold">No Products Found</Text>
            <Text className="text-txt-muted text-sm text-center mt-2 px-10">Add your first product to start managing inventory.</Text>
          </View>
        }
      />

      {/* Stock Adjustment Modal */}
      <Modal visible={!!selectedProduct} transparent animationType="slide">
        <View className="flex-1 justify-end bg-slate-900/40">
          <TouchableOpacity className="flex-1" onPress={() => setSelectedProduct(null)} />
          <View className="bg-white rounded-t-[50px] p-10 shadow-2xl border-t border-slate-100">
            <View className="flex-row items-center justify-between mb-8">
              <View className="flex-1 mr-4">
                <Text className="text-txt-muted text-xs font-black uppercase tracking-widest mb-1">Adjust Quantity</Text>
                <Text className="text-txt text-3xl font-black" numberOfLines={1}>{selectedProduct?.name}</Text>
              </View>
              <TouchableOpacity onPress={() => setSelectedProduct(null)} className="bg-slate-50 p-4 rounded-full border border-slate-100">
                <X size={20} color="#0f172a" />
              </TouchableOpacity>
            </View>

            <View className="bg-primary/5 rounded-[32px] p-6 mb-8 items-center border border-primary/10">
              <Text className="text-primary text-xs font-black uppercase tracking-tighter mb-2">Available Stock</Text>
              <Text className="text-primary text-6xl font-black">{selectedProduct?.quantity}</Text>
            </View>

            <Input
              label="Update value (+ or -)"
              placeholder="e.g. 10 or -5"
              value={adjustment}
              onChangeText={setAdjustment}
              keyboardType="numeric"
            />

            <View className="flex-row gap-4 mt-2">
              <Button title="Cancel" variant="secondary" className="flex-1 py-5" onPress={() => setSelectedProduct(null)} />
              <Button title="Update" className="flex-1 py-5" onPress={handleAdjustStock} />
            </View>
          </View>
        </View>
      </Modal>

      {/* Edit Product Modal */}
      <Modal visible={!!editProduct} transparent animationType="slide">
        <View className="flex-1 justify-end bg-slate-900/40">
          <TouchableOpacity className="flex-1" onPress={() => setEditProduct(null)} />
          <View className="bg-white rounded-t-[50px] p-10 shadow-2xl border-t border-slate-100">
            <View className="flex-row items-center justify-between mb-10">
              <View className="flex-1 mr-4">
                <Text className="text-txt-muted text-xs font-black uppercase tracking-widest mb-1">Edit Product Info</Text>
                <Text className="text-txt text-3xl font-black">Member Settings</Text>
              </View>
              <TouchableOpacity onPress={() => setEditProduct(null)} className="bg-slate-50 p-4 rounded-full border border-slate-100">
                <X size={20} color="#0f172a" />
              </TouchableOpacity>
            </View>

            <Input
              label="Display Name"
              placeholder="Product Name"
              value={editProduct?.name}
              onChangeText={(text) => setEditProduct({ ...editProduct, name: text })}
            />
            <Input
              label="Target Price ($)"
              placeholder="0.00"
              value={editProduct?.price}
              onChangeText={(text) => setEditProduct({ ...editProduct, price: text })}
              keyboardType="numeric"
            />

            <View className="flex-row gap-4 mt-4">
              <Button title="Delete" variant="danger" className="flex-1 opacity-20" onPress={() => {}} />
              <Button title="Save Changes" className="flex-[2] py-5" onPress={handleUpdateProduct} />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
