import { Stack } from 'expo-router';
import { TagProvider } from './context/TagContext';
import { TransactionProvider } from './context/TransactionContext'; // <--- Importamos

export default function RootLayout() {
  return (
    // Anidamos los Providers (Tags y Transacciones)
    <TagProvider>
      <TransactionProvider>
        <Stack>
          <Stack.Screen name="index" options={{ title: 'Mis Finanzas' }} />
          <Stack.Screen name="tags" options={{ title: 'Etiquetas', presentation: 'modal' }} />
          {/* Nueva Pantalla */}
          <Stack.Screen name="recurring" options={{ title: 'Ingresos Recurrentes' }} />
        </Stack>
      </TransactionProvider>
    </TagProvider>
  );
}