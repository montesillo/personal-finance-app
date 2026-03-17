import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useTags } from './context/TagContext';

export default function TagsManagerScreen() {
  const { tags, addTag, removeTag } = useTags();
  const [newTag, setNewTag] = useState('');

  const handleAdd = () => {
    addTag(newTag);
    setNewTag('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.sectionLabel}>Agregar Nueva Etiqueta</Text>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <TextInput
            style={[styles.input, { flex: 1, marginBottom: 0 }]}
            placeholder="Ej. Gimnasio"
            value={newTag}
            onChangeText={setNewTag}
          />
          <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
            <Text style={{color: 'white', fontWeight: 'bold'}}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={[styles.sectionLabel, { marginLeft: 20, marginTop: 20 }]}>Mis Etiquetas</Text>
      
      <View style={styles.tagsGrid}>
        {tags.map(tag => (
          <TouchableOpacity 
            key={tag} 
            style={styles.tagPill}
            onLongPress={() => Alert.alert('Eliminar', `¿Borrar "${tag}"?`, [
                { text: 'Cancelar' },
                { text: 'Borrar', style: 'destructive', onPress: () => removeTag(tag) }
            ])}
          >
            <Text style={styles.tagText}>{tag}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F2F7' },
  formContainer: { padding: 20, backgroundColor: '#FFF', marginTop: 20 },
  sectionLabel: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  input: { backgroundColor: '#F2F2F7', padding: 12, borderRadius: 8 },
  addButton: { backgroundColor: '#007AFF', width: 44, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  tagsGrid: { flexDirection: 'row', flexWrap: 'wrap', padding: 20, gap: 10 },
  tagPill: { backgroundColor: '#FFF', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: '#DDD' },
  tagText: { fontWeight: '600', color: '#333' }
});