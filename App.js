import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function Formulario() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [resumo, setResumo] = useState(null);

  const handleEnviar = () => {
    setResumo({ nome, email, mensagem });
  };

  return (
    <View style={styles.area}>
      <View style={styles.card}>
        <Text style={styles.titulo}>Contato</Text>
        <TextInput
          style={styles.input}
          placeholder="Nome completo"
          placeholderTextColor="#89a"
          onChangeText={setNome}
          value={nome}
        />
        <TextInput
          style={styles.input}
          placeholder="E-mail"
          placeholderTextColor="#89a"
          keyboardType="email-address"
          onChangeText={setEmail}
          value={email}
        />
        <TextInput
          style={styles.textarea}
          placeholder="Digite sua mensagem"
          placeholderTextColor="#89a"
          multiline
          numberOfLines={4}
          onChangeText={setMensagem}
          value={mensagem}
        />
        <TouchableOpacity style={styles.button} onPress={handleEnviar}>
          <Text style={styles.buttonText}>Enviar</Text>
        </TouchableOpacity>
      </View>
      {resumo && (
        <View style={styles.resumoCard}>
          <Text style={styles.resumoTitulo}>Resumo do envio:</Text>
          <Text>Nome: <Text style={styles.bold}>{resumo.nome}</Text></Text>
          <Text>E-mail: <Text style={styles.bold}>{resumo.email}</Text></Text>
          <Text>Mensagem: <Text style={styles.bold}>{resumo.mensagem}</Text></Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  area: {
    flex: 1,
    backgroundColor: '#f4f7fb',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    width: 340,
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 26,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.13,
    shadowOffset: { width: 1, height: 4 },
    shadowRadius: 12,
    elevation: 4,
  },
  titulo: {
    fontSize: 22,
    marginBottom: 15,
    color: '#346072',
    fontWeight: 'bold',
    letterSpacing: 2
  },
  input: {
    height: 48,
    borderColor: '#aec6cf',
    borderWidth: 1.3,
    borderRadius: 12,
    marginVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#f0f5fa',
    color: '#2d2d2d',
    fontSize: 16,
  },
  textarea: {
    height: 90,
    borderColor: '#aec6cf',
    borderWidth: 1.3,
    borderRadius: 12,
    marginVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#f0f5fa',
    color: '#2d2d2d',
    fontSize: 16,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#65b0e3',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 14,
    shadowColor: '#65b0e3',
    shadowRadius: 4,
    shadowOpacity: 0.10,
    elevation: 2,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1.1,
  },
  resumoCard: {
    width: 340,
    backgroundColor: '#e7eef6',
    borderRadius: 12,
    padding: 20,
    marginTop: 18,
  },
  resumoTitulo: {
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#346072',
    fontSize: 15,
  },
  bold: {
    fontWeight: 'bold',
    color: '#444'
  }
});