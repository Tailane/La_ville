import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function CarrinhoScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Seu Carrinho</Text>
      <Text style={styles.text}>Você adicionou 1 Cheese Duplo</Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Finalizar Pedido</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Menu')}>
        <Text style={styles.link}>Voltar ao Cardápio</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 15 },
  text: { fontSize: 16, marginBottom: 20 },
  button: { backgroundColor: '#f7b500', padding: 12, borderRadius: 10, width: '80%', alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  link: { marginTop: 15, color: '#f7b500', fontWeight: 'bold' },
});

