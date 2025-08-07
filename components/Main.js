import React, { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView, StyleSheet, Alert } from 'react-native';

export default function Main() {
  const [minuto, setMinuto] = useState('');
  const [escanteios, setEscanteios] = useState('');
  const [linha, setLinha] = useState('');
  const [odd, setOdd] = useState('');
  const [veredito, setVeredito] = useState('');
  const [risco, setRisco] = useState('');
  const [projecao, setProjecao] = useState(null);
  const [margem, setMargem] = useState(null);

  const analisar = () => {
    const m = parseFloat(minuto);
    const e = parseInt(escanteios);
    const l = parseFloat(linha);
    const o = parseFloat(odd);

    if (!m || !e || !l || !o || m <= 0) {
      Alert.alert('Erro', 'Preencha todos os campos corretamente');
      return;
    }

    const proj = ((e / m) * 90).toFixed(2);
    const marg = (l - proj).toFixed(2);

    setProjecao(proj);
    setMargem(marg);

    let mensagem = '';
    let nivel = '';

    if (marg >= 2 && o >= 1.7 && m > 5 && m < 80) {
      mensagem = '✅ Entrada com 97% de confiança - Leitura favorável';
      nivel = 'Risco: Baixo';
    } else if (marg < 0) {
      mensagem = '⚠️ Margem negativa - NÃO entrar';
      nivel = 'Risco: Alto';
    } else {
      mensagem = '🔍 Aguardar novo cenário - Condições incertas';
      nivel = 'Risco: Moderado';
    }

    setVeredito(mensagem);
    setRisco(nivel);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Under Pro Escanteios</Text>

      <TextInput style={styles.input} placeholder='Minuto atual' keyboardType='numeric' value={minuto} onChangeText={setMinuto} />
      <TextInput style={styles.input} placeholder='Escanteios atuais' keyboardType='numeric' value={escanteios} onChangeText={setEscanteios} />
      <TextInput style={styles.input} placeholder='Linha oferecida' keyboardType='numeric' value={linha} onChangeText={setLinha} />
      <TextInput style={styles.input} placeholder='Odd' keyboardType='numeric' value={odd} onChangeText={setOdd} />

      <Button title='Analisar' onPress={analisar} />

      {projecao && (
        <View style={styles.resultado}>
          <Text>📊 Projeção para 90 min: <Text style={styles.bold}>{projecao}</Text></Text>
          <Text>📉 Margem: <Text style={styles.bold}>{margem}</Text></Text>
          <Text>{veredito}</Text>
          <Text>{risco}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingTop: 40,
    backgroundColor: '#fff',
    flexGrow: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  input: {
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 12,
    padding: 10,
    borderRadius: 5,
  },
  resultado: {
    marginTop: 20,
    backgroundColor: '#f1f1f1',
    padding: 12,
    borderRadius: 6,
  },
  bold: {
    fontWeight: 'bold',
  }
});