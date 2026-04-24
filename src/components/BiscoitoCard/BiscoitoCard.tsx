import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { styles } from '../../styles/biscoitoStyle';

const frases: string[] = [
    'Acredite no seu potencial — grandes conquistas vêm de pequenos passos.',
    'A coragem não é a ausência do medo, mas a decisão de que algo é mais importante.',
    'O sucesso é a soma de pequenos esforços repetidos dia após dia.',
    'Quem semeia bondade, colhe amizades verdadeiras.',
    'Cada amanhecer traz uma nova chance de recomeçar.',
    'A persistência transforma sonhos em realidade.',
    'Sorria — a felicidade é contagiante e gratuita.',
    'Seus limites existem apenas na sua imaginação.',
    'A gratidão abre as portas da abundância.',
    'Faça hoje o que seu eu do futuro agradecerá.',
];

export default function BiscoitoCard() {
    const [frase, setFrase] = useState<string>('');
    const [biscoitoAberto, setBiscoitoAberto] = useState<boolean>(false);

    function quebrarBiscoito(): void {
        const indice = Math.floor(Math.random() * frases.length);
        setFrase(frases[indice]);
        setBiscoitoAberto(true);
    }

    const imagemBiscoito = biscoitoAberto
        ? require('../../../assets/biscoito-aberto.png')
        : require('../../../assets/biscoito-fechado.png');

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Biscoito da Sorte</Text>

            <Image source={imagemBiscoito} style={styles.imagem} />

            {frase !== '' && (
                <View style={styles.fraseContainer}>
                    <Text style={styles.frase}>{frase}</Text>
                </View>
            )}

            <TouchableOpacity style={styles.botao} onPress={quebrarBiscoito}>
                <Text style={styles.botaoTexto}>Quebrar Biscoito</Text>
            </TouchableOpacity>
        </View>
    );
}
