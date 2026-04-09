import React, { useState } from 'react';
import { Image, Text, View, TouchableOpacity } from 'react-native';
import { estilos } from './src/styleSheet/estilos';

function App() {

  let ArrayFrases = [
    'O sucesso é a soma de pequenos esforços repetidos dia após dia.',
    'Quem planta bondade colhe felicidade.',
    'A persistência é o caminho do êxito.',
    'Grandes conquistas começam com um único passo.',
    'Sorria, pois o melhor ainda está por vir.',
    'A gratidão transforma o que temos em suficiente.',
    'Cada dia é uma nova chance de mudar sua história.',
  ];

  const [textoBotao, setTextoBotao] = useState('Quebrar Biscoito...');
  const [imgBiscoito, setImgBiscoito] = useState(require('./img/BS02_biscoito.png'));
  const [textoFrase, setTextoFrase] = useState('Quebre e veja sua frase da sorte...');

  function alteraStatusBiscoito() {
    if (textoBotao == 'Quebrar Biscoito...') {
      const numFrase = Math.floor(Math.random() * ArrayFrases.length);
      setTextoFrase(ArrayFrases[numFrase]);
      setTextoBotao('Nova Tentativa');
      setImgBiscoito(require('./img/BS01_biscoitoAberto.png'));
    } else {
      setTextoBotao('Quebrar Biscoito...');
      setImgBiscoito(require('./img/BS02_biscoito.png'));
      setTextoFrase('Quebre e veja sua frase da sorte...');
    }
  }

  return (
    <View style={estilos.areaFundo}>
      <View style={estilos.areaTitulo}>
        <Text style={estilos.titulo}>App Biscoito da Sorte</Text>
      </View>
      <View style={estilos.areaImg}>
        <Image source={imgBiscoito}
          style={estilos.img} />
      </View>
      <View style={{ alignItems: 'center' }}>
        <Text style={estilos.textoFrase}>{textoFrase}</Text>
        <TouchableOpacity style={estilos.botao}
          onPress={alteraStatusBiscoito}>
          <View style={estilos.areaBotao}>
            <Image source={require('./img/BS03_Btn_icone_01.png')}
              style={{ marginRight: 20, width: 40, height: 40 }} />
            <Text style={estilos.textoBotao}>{textoBotao}</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default App;
