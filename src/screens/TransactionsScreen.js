import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowUpRight, ArrowDownLeft, PlusCircle, Clock, Info, CheckCircle, Edit, ListFilter, Activity } from 'lucide-react-native';

const PAGE_SIZE = 5;

export default function TransactionsScreen() {
  const { transactions } = useApp();
  const [page, setPage] = useState(1);

  const paginatedTransactions = transactions.slice(0, page * PAGE_SIZE);
  const hasMore = transactions.length > paginatedTransactions.length;

  const renderTransaction = ({ item }) => {
    const isIncrease = item.amount > 0;
    const isCreation = item.type === 'PRODUCT_CREATED';
    const isUpdate = item.type === 'PRODUCT_UPDATED';
    
    let Icon = (isIncrease || isCreation) ? ArrowUpRight : ArrowDownLeft;
    let color = (isIncrease || isCreation) ? '#10b981' : '#f43f5e';
    let bgOpacity = (isIncrease || isCreation) ? 'bg-emerald-500/5' : 'bg-rose-500/5';
    let borderColor = (isIncrease || isCreation) ? 'border-emerald-500/10' : 'border-rose-500/10';

    if (isUpdate) {
        Icon = Edit;
        color = '#4f46e5';
        bgOpacity = 'bg-primary/5';
        borderColor = 'border-primary/10';
    }

    return (
      <View 
        className={`bg-white rounded-[32px] p-6 mb-5 border ${borderColor} flex-row items-center justify-between shadow-2xl shadow-slate-200`}
      >
        <View className="flex-row items-center flex-1 mr-4">
          <View className={`${bgOpacity} p-4 rounded-3xl mr-5 border ${borderColor}`}>
            <Icon size={24} color={color} strokeWidth={2} />
          </View>
          <View className="flex-1">
            <Text className="text-txt text-xl font-bold mb-1 tracking-tight" numberOfLines={1}>{item.productName}</Text>
            <View className="flex-row items-center">
              <Clock size={12} color="#64748b" />
              <Text className="text-txt-muted text-[10px] ml-1.5 font-bold uppercase tracking-widest leading-3">
                {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {new Date(item.timestamp).toLocaleDateString()}
              </Text>
            </View>
          </View>
        </View>

        {!isUpdate && (
            <View className="items-end bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100">
                <Text className={`text-base font-black ${isIncrease || isCreation ? 'text-emerald-500' : 'text-rose-500'}`}>
                {isIncrease || isCreation ? '+' : ''}{item.amount}
                </Text>
                <Text className="text-txt-muted text-[8px] font-black uppercase tracking-widest mt-0.5">
                Qty
                </Text>
            </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8fafc' }}>
      <View className="mt-8 mb-8 px-6">
        <View className="flex-row items-center justify-between mb-4">
            <View className="bg-primary/5 p-4 rounded-2xl border border-primary/10">
                <Activity size={28} color="#4f46e5" strokeWidth={1} />
            </View>
            <View className="bg-white p-4 rounded-full border border-slate-100 shadow-sm">
                <ListFilter size={20} color="#64748b" />
            </View>
        </View>
        <Text className="text-txt text-5xl font-black mb-3 tracking-tighter">Timeline.</Text>
        <Text className="text-txt-muted text-lg font-medium leading-relaxed pr-10">Historical record of inventory developments and adjustments.</Text>
      </View>

      <FlatList
        data={paginatedTransactions}
        renderItem={renderTransaction}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 100 }}
        ListEmptyComponent={
          <View className="items-center justify-center pt-24 px-10">
            <View className="bg-white p-12 rounded-full mb-8 border border-slate-100 shadow-xl shadow-slate-200">
                <CheckCircle size={80} color="#f1f5f9" strokeWidth={1} />
            </View>
            <Text className="text-txt text-xl font-bold">Inbox is empty.</Text>
            <Text className="text-txt-muted text-sm text-center mt-3 leading-relaxed">System activity will be logged here in real-time as changes are made.</Text>
          </View>
        }
        ListFooterComponent={
          hasMore ? (
            <TouchableOpacity 
              onPress={() => setPage(page + 1)}
              className="py-10 items-center justify-center mb-10"
            >
              <View className="bg-white px-8 py-5 rounded-[28px] shadow-sm border border-slate-100 flex-row items-center">
                 <Text className="text-txt text-base font-black uppercase tracking-widest mr-3">Load Older</Text>
                 <ArrowUpRight size={18} color="#0f172a" strokeWidth={3} />
              </View>
            </TouchableOpacity>
          ) : (
            <View className="h-40" />
          )
        }
      />
    </SafeAreaView>
  );
}
