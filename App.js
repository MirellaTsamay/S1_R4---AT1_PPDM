import 'react-native-gesture-handler';
import { useEffect, useState } from 'react'; // Importado o useState
import { Alert, ActivityIndicator, View } from 'react-native'; // Importados componentes de carregamento
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Lista from './src/screens/Lista';
import Cadastro from './src/screens/Cadastro';
import { initDatabase } from './src/database/Database';

const Stack = createStackNavigator();

export default function App() {
  const [bancoPronto, setBancoPronto] = useState(false); 

  useEffect(() => {
    initDatabase()
      .then(() => {
        setBancoPronto(true);
      })
      .catch((error) => {
        console.warn('Erro ao inicializar banco de dados', error);
        Alert.alert('Erro', 'Nao foi possivel inicializar o banco de dados.');
      });
  }, []);

  // Enquanto o banco de dados está sendo criado, exibe uma tela de carregamento limpa
  if (!bancoPronto) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f3f4f6' }}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  // Renderiza a navegação normalmente após o banco estar pronto
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Lista">
        <Stack.Screen name="Lista" component={Lista} options={{ title: 'Contatos' }} />
        <Stack.Screen name="Cadastro" component={Cadastro} options={{ title: 'Cadastro' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}