import { useState, useEffect, useCallback } from "react";
import {View, Text, TextInput, TouchableOpacity, StyleSheet, Alert} from 'react-native'
import { saveContato, updateContato } from '../../database/Database'

export default function Cadastro({navigation, route}) {
    const contato = route.params?.contato ?? null;

    const [nome, setNome] = useState('');
    const [telefone, setTelefone] = useState('');

    useEffect(() => {
        if (contato) {
            setNome(contato.nome ?? '');
            setTelefone(contato.telefone ?? '');
        } else {
            setNome('');
            setTelefone('');
        }
    }, [contato]);

    const salvar = async () => {
        const nomeLimpo = nome.trim();
        const telefoneLimpo = telefone.trim();

        // validação do nome mnimo de 3 caracteres
        if (nomeLimpo.length < 3) {
            Alert.alert('Validação', 'O nome do contato deve possuir no mínimo 3 caracteres.');
            return;
        }

        // validacao do telefone apenas digitos numericos e pelo menos 9 digitos
        const telefoneRegex = /^\d{9,}$/; 
        if (!telefoneRegex.test(telefoneLimpo)) {
            Alert.alert('validação', 'o telefone deve conter apenas números e ter pelo menos 9 dígitos.');
            return;
        }

        // Mudamos para try/catch para garantir que se o banco falhar, o erro apareça em um Alert em vez de travar a tela
        try {
            if (contato?.id) {
                await updateContato(contato.id, nomeLimpo, telefoneLimpo);
            } else {
                await saveContato(nomeLimpo, telefoneLimpo);
            }
            
            // Força a volta para a tela anterior após o banco terminar de salvar
            navigation.goBack();
        } catch (error) {
            console.warn('erro ao salvar contato', error);
            Alert.alert('erro', 'nao foi possivel salvar o contato');
        }
    };

    return (
        <View style={styles.container}>
        <Text style={styles.label}>Nome</Text>
        <TextInput
            style={styles.input}
            value={nome}
            onChangeText={setNome}
            placeholder="Digite o nome"
        />

        <Text style={styles.label}>Telefone</Text>
        <TextInput
            style={styles.input}
            value={telefone}
            onChangeText={setTelefone}
            placeholder="Digite o telefone"
            keyboardType="phone-pad"
        />

        <TouchableOpacity style={styles.botao} onPress={salvar}>
            <Text style={styles.botaoTexto}>{contato?.id ? 'Atualizar' : 'Salvar'}</Text>
        </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    marginBottom: 16,
    backgroundColor: '#f9fafb',
  },
  botao: {
    backgroundColor: '#10b981',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});