import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>EDUAPP</Text>
      <Text>Menú principal</Text>
      <Button title="Oferta académica"
        onPress={() => Alert.alert('Oferta académica', 'Aquí estarán tus cursos')} />
      <Button title="Horarios"
        onPress={() => Alert.alert('Horarios ', 'Aquí estarán tus tareas')} />
      <Button title="Contacto"
        onPress={() => Alert.alert('Contacto', 'Aquí estará tu perfil')} />
    </View>
  );
}