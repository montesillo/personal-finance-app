import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, FlatList, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTags } from '../context/TagContext';
// Importamos el nuevo hook
import { Transaction, TransactionType, useTransactions } from '../context/TransactionContext';

export default function HomeScreen() {
  const router = useRouter();
  const { tags } = useTags();
  // Extraemos todo del contexto global
  const { transactions, balance, addTransaction, recurringIncomes, applyRecurringIncome } = useTransactions();
  
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [selectedTag, setSelectedTag] = useState(tags[0] || 'General');

  const handleManualTransaction = (type: TransactionType) => {
    const value = parseFloat(amount);
    if (isNaN(value) || value <= 0) return;
    
    // Usamos la función del contexto
    addTransaction({
      description: description.trim(),
      tag: selectedTag,
      amount: value,
      type,
    });
    
    setAmount('');
    setDescription('');
  };

  // Función para mostrar opciones de nómina rápida
  const showPayrollOptions = () => {
    if (recurringIncomes.length === 0) {
      Alert.alert("Sin configuración", "Primero configura tus ingresos recurrentes", [
        { text: "Ir a configurar", onPress: () => router.push('/recurring') },
        { text: "Cancelar" }
      ]);
      return;
    }

    // Si hay nóminas, preguntamos cuál aplicar
    Alert.alert(
      "Ingreso Recurrente",
      "¿Qué ingreso deseas registrar hoy?",
      [
        ...recurringIncomes.map(inc => ({
          text: `${inc.name} ($${inc.amount})`,
          onPress: () => applyRecurringIncome(inc.id)
        })),
        { text: "Cancelar", style: "cancel" }
      ]
    );
  };

  const renderItem = ({ item }: { item: Transaction }) => (
     <View style={styles.transactionItem}>
         <View>
             <Text style={styles.transactionTitle}>{item.description || item.tag}</Text>
             <Text style={styles.transactionSubtitle}>{new Date(item.date).toLocaleDateString()} • {item.tag}</Text>
         </View>
         <Text style={{fontWeight: 'bold', color: item.type === 'income' ? '#34C759' : '#FF3B30'}}>
             {item.type === 'income' ? '+' : '-'}${item.amount.toFixed(2)}
         </Text>
     </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Balance Total</Text>
        <Text style={styles.balanceText}>${balance.toFixed(2)}</Text>
        
        <View style={styles.headerLinks}>
          <TouchableOpacity onPress={() => router.push('/tags')}>
            <Text style={styles.linkText}>Etiquetas</Text>
          </TouchableOpacity>
          <Text style={{color: '#ccc'}}>|</Text>
          <TouchableOpacity onPress={() => router.push('/recurring')}>
            <Text style={styles.linkText}>Nóminas</Text>
          </TouchableOpacity>
        </View>

        {/* BOTÓN MÁGICO DE COBRO RÁPIDO */}
        {recurringIncomes.length > 0 && (
          <TouchableOpacity style={styles.quickPayButton} onPress={showPayrollOptions}>
            <Text style={styles.quickPayText}>💰 Registrar Nómina</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.formContainer}>
        {/* ... (El formulario se mantiene igual que antes) ... */}
        <TextInput style={styles.input} placeholder="Monto" keyboardType="numeric" value={amount} onChangeText={setAmount} />
        <TextInput style={styles.input} placeholder="Descripción" value={description} onChangeText={setDescription} />
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{marginBottom: 10}}>
           {tags.map(tag => (
               <TouchableOpacity 
                  key={tag} 
                  onPress={() => setSelectedTag(tag)}
                  style={[styles.tagPill, selectedTag === tag ? {backgroundColor: '#007AFF'} : {}]}
                >
                   <Text style={{color: selectedTag === tag ? 'white' : 'black'}}>{tag}</Text>
               </TouchableOpacity>
           ))}
        </ScrollView>

        <View style={{flexDirection:'row', gap: 10}}>
             <TouchableOpacity style={[styles.button, {backgroundColor: '#FF3B30'}]} onPress={() => handleManualTransaction('expense')}><Text style={{color:'white'}}>Gasto</Text></TouchableOpacity>
             <TouchableOpacity style={[styles.button, {backgroundColor: '#34C759'}]} onPress={() => handleManualTransaction('income')}><Text style={{color:'white'}}>Ingreso</Text></TouchableOpacity>
        </View>
      </View>

      <FlatList data={transactions} renderItem={renderItem} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F2F2F7' },
    header: { padding: 20, alignItems: 'center', backgroundColor: 'white' },
    headerTitle: { color: '#888' },
    balanceText: { fontSize: 32, fontWeight: 'bold' },
    headerLinks: { flexDirection: 'row', gap: 10, marginTop: 10 },
    linkText: { color: '#007AFF', fontWeight: '600' },
    quickPayButton: { marginTop: 15, backgroundColor: '#E8F5E9', paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20 },
    quickPayText: { color: '#2E7D32', fontWeight: 'bold' },
    
    formContainer: { padding: 20 },
    input: { backgroundColor: 'white', padding: 10, borderRadius: 8, marginBottom: 10 },
    tagPill: { padding: 8, marginRight: 8, borderRadius: 15, borderWidth: 1, borderColor: '#ddd' },
    button: { flex: 1, padding: 15, borderRadius: 8, alignItems: 'center' },
    transactionItem: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, backgroundColor: 'white', marginHorizontal: 20, marginBottom: 10, borderRadius: 8 },
    transactionTitle: { fontWeight: 'bold' },
    transactionSubtitle: { color: '#888', fontSize: 12 }
});