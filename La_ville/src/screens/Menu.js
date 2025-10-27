import React from 'react';
import { 
  View, 
  Text, 
  Image, 
  ScrollView, 
  TouchableOpacity, 
  StyleSheet 
} from 'react-native';

const Menu = ({ navigation }) => {
  const produtos = [
    {
      id: 1,
      nome: 'Jacquim Burger',
      preco: 'R$ 28,90',
      imagem: require('../../assets/cheeseburger.jpg'), // coloque aqui sua imagem local
    },
    {
      id: 2,
      nome: 'Cheddar Bacon',
      preco: 'R$ 31,90',
      imagem: require('../../assets/cheddar.jpg'),
    },
    {
      id: 3,
      nome: 'La Ville Duplo',
      preco: 'R$ 33,90',
      imagem: require('../../assets/laville.jpg'),
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Cabeçalho */}
        <Text style={styles.logoText}>La Ville Burger</Text>

        {/* Banner Promocional */}
        <View style={styles.promoContainer}>
          <Image
            source={require('../../assets/promo.jpg')} // banner promocional
            style={styles.promoImage}
          />
          <View style={styles.promoTextContainer}>
            <Text style={styles.promoTitle}>PROMOÇÃO</Text>
            <Text style={styles.promoSubtitle}>Compre 4 Jacquim e leve uma</Text>
            <Text style={styles.promoHighlight}>BATATA GRÁTIS</Text>
          </View>
        </View>

        {/* Lista de Lanches */}
        <Text style={styles.sectionTitle}>Cardápio</Text>
        <View style={styles.cardapioContainer}>
          {produtos.map((item) => (
            <View key={item.id} style={styles.card}>
              <Image source={item.imagem} style={styles.cardImage} />
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle}>{item.nome}</Text>
                <Text style={styles.cardPrice}>{item.preco}</Text>
                <TouchableOpacity style={styles.cardButton}>
                  <Text style={styles.cardButtonText}>Adicionar</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Barra Inferior */}
      {/* <View style={styles.footer}>
        <TouchableOpacity onPress={() => navigation.navigate('Carrinho')}>
          <Text style={styles.footerText}>🛒 Carrinho</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Perfil')}>
          <Text style={styles.footerText}>👤 Perfil</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.footerText}>↩️ Sair</Text>
        </TouchableOpacity>
      </View> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  logoText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#e74c3c',
    textAlign: 'center',
    marginTop: 40,
  },
  promoContainer: {
    margin: 20,
    backgroundColor: '#ffeb99',
    borderRadius: 12,
    overflow: 'hidden',
  },
  promoImage: {
    width: '100%',
    height: 160,
    resizeMode: 'cover',
  },
  promoTextContainer: {
    padding: 10,
    alignItems: 'center',
  },
  promoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#e74c3c',
  },
  promoSubtitle: {
    fontSize: 14,
    color: '#333',
  },
  promoHighlight: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#f39c12',
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 20,
    marginVertical: 10,
  },
  cardapioContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  card: {
    width: '90%',
    backgroundColor: '#f2f2f2',
    borderRadius: 12,
    marginBottom: 20,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  cardInfo: {
    padding: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  cardPrice: {
    fontSize: 16,
    color: '#e74c3c',
    marginVertical: 5,
  },
  cardButton: {
    backgroundColor: '#e74c3c',
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
    marginTop: 5,
  },
  cardButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#e74c3c',
    paddingVertical: 15,
  },
  footerText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default Menu;
