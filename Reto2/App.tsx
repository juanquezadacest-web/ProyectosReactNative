import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Agenda personal</Text>
      <Text>Menú      </Text>
      <Button title="Clases"
        onPress={() => Alert.alert('Clases', 'Aquí estarán tus cursos')} />
      <Button title="Actividades "
        onPress={() => Alert.alert('Actividades  ', 'Aquí estarán tus tareas')} />
      <Button title="Recordatorios"
        onPress={() => Alert.alert('Recordatorios', 'Aquí estará tu perfil')} />
    </View>
  );
}