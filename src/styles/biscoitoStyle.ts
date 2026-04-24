import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF8E1',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 24,
    },

    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#E65100',
        marginBottom: 32,
        letterSpacing: 1,
    },

    imagem: {
        width: 200,
        height: 200,
        resizeMode: 'contain',
        marginBottom: 32,
    },

    fraseContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 20,
        marginBottom: 32,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        width: '100%',
    },

    frase: {
        fontSize: 16,
        color: '#4E342E',
        textAlign: 'center',
        fontStyle: 'italic',
        lineHeight: 24,
    },

    botao: {
        backgroundColor: '#E65100',
        paddingVertical: 14,
        paddingHorizontal: 40,
        borderRadius: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 5,
    },

    botaoTexto: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
});
