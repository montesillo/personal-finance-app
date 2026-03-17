import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTags } from './context/TagContext';
import { FrequencyType, useTransactions } from './context/TransactionContext';

export default function RecurringScreen() {
  const router = useRouter();
  const { addRecurringConfig, recurringIncomes } = useTransactions();
  const { tags } = useTags();

  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [frequency, setFrequency] = useState<FrequencyType>('biweekly'); // Default quincenal
  
  const handleSave = () => {
    const val = parseFloat(amount);
    if (!name || isNaN(val) || val <= 0) {
      Alert.alert("Error", "Revisa los campos");
      return;
    }

    addRecurringConfig({
      name,
      amount: val,
      frequency,
      tag: 'Nómina' // Por defecto, o podrías hacer un selector de tags
    });
    
    Alert.alert("Listo", "Ingreso recurrente guardado");
    router.back();
  };

  // Componente para el selector de frecuencia
  const FrequencyOption = ({ label, value }: { label: string, value: FrequencyType }) => (
    <TouchableOpacity 
      style={[styles.freqOption, frequency === value && styles.freqSelected]}
      onPress={() => setFrequency(value)}
    >
      <Text style={[styles.freqText, frequency === value && styles.textSelected]}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Configurar Nuevo Ingreso</Text>
        
        <TextInput 
          style={styles.input} 
          placeholder="Nombre (Ej. Nómina Trabajo)" 
          value={name} 
          onChangeText={setName} 
        />
        
        <TextInput 
          style={styles.input} 
          placeholder="Monto (Ej. 8000)" 
          keyboardType="numeric" 
          value={amount} 
          onChangeText={setAmount} 
        />

        <Text style={styles.label}>Frecuencia de pago:</Text>
        <View style={styles.freqContainer}>
          <FrequencyOption label="Semanal" value="weekly" />
          <FrequencyOption label="Quincenal" value="biweekly" />
          <FrequencyOption label="Mensual" value="monthly" />
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveText}>Guardar Configuración</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Mis Ingresos Configurados</Text>
      <FlatList 
        data={recurringIncomes}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View>
              <Text style={styles.itemTitle}>{item.name}</Text>
              <Text style={styles.itemSub}>{item.frequency} • {item.tag}</Text>
            </View>
            <Text style={styles.itemAmount}>${item.amount}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F2F2F7' },
  card: { backgroundColor: 'white', padding: 20, borderRadius: 12, marginBottom: 20 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  input: { backgroundColor: '#F9F9F9', padding: 12, borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: '#eee' },
  label: { marginBottom: 8, color: '#666' },
  freqContainer: { flexDirection: 'row', gap: 8, marginBottom: 20 },
  freqOption: { flex: 1, padding: 10, borderRadius: 8, borderWidth: 1, borderColor: '#ddd', alignItems: 'center' },
  freqSelected: { backgroundColor: '#007AFF', borderColor: '#007AFF' },
  freqText: { color: '#333' },
  textSelected: { color: 'white', fontWeight: 'bold' },
  saveButton: { backgroundColor: '#34C759', padding: 15, borderRadius: 8, alignItems: 'center' },
  saveText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#555', marginBottom: 10 },
  item: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: 'white', padding: 15, borderRadius: 8, marginBottom: 8 },
  itemTitle: { fontWeight: '600' },
  itemSub: { color: '#888', fontSize: 12, textTransform: 'capitalize' },
  itemAmount: { fontWeight: 'bold', color: '#34C759' }
});