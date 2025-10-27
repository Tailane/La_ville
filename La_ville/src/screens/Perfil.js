import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

export default function PerfilScreen() {
  return (
    <View style={styles.container}>
      <Image source={require('../assets/logo.jpeg')} style={styles.logo} />
      <Text style={styles.title}>Meu Perfil</Text>
      <Text style={styles.text}>Nome: Cliente La Ville</Text>
      <Text style={styles.text}>Email: cliente@laville.com</Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Editar perfil</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.logout]}>
        <Text style={styles.buttonText}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  logo: { width: 120, height: 120, marginBottom: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  text: { fontSize: 16, marginVertical: 5 },
  button: { backgroundColor: '#f7b500', padding: 12, borderRadius: 10, marginTop: 15, width: '60%', alignItems: 'center' },
  logout: { backgroundColor: '#e74c3c' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
