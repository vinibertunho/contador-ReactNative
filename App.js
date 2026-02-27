import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';

export default function App() {
    const [contador, setContador] = useState(0);

    const incrementar = () => {
        setContador(contador + 1);
    };
    const decrementar = () => {
        setContador(contador - 1);
    };
    const resetar = () => {
        setContador(0);
    };

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.label}>SISTEMA DE CONTAGEM</Text>

                <View style={styles.displayContainer}>
                    <Text style={styles.numero}>{contador}</Text>
                </View>

                <View style={styles.buttonRow}>
                    <TouchableOpacity
                        style={[styles.btn, styles.btnMenos]}
                        onPress={decrementar}
                        activeOpacity={0.7}>
                        <Text style={styles.btnText}>-</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.btn, styles.btnMais]}
                        onPress={incrementar}
                        activeOpacity={0.7}>
                        <Text style={styles.btnText}>+</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.resetContainer} onPress={resetar}>
                    <Text style={styles.resetText}>RESET DATABASE</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#050505', // Preto quase absoluto
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        width: '90%',
        backgroundColor: '#0D0D0D',
        borderRadius: 30,
        padding: 25,
        borderWidth: 1,
        borderColor: '#1A1A1A',
        alignItems: 'center',
        // Sombra para dar aspecto de flutuação
        shadowColor: '#FF0000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.15,
        shadowRadius: 20,
        elevation: 15,
    },
    label: {
        color: '#FF0000',
        fontSize: 12,
        fontWeight: '900',
        letterSpacing: 3,
        marginBottom: 20,
        opacity: 0.8,
    },
    displayContainer: {
        width: '100%',
        backgroundColor: '#000',
        height: 150,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 30,
        borderWidth: 1,
        borderColor: '#300', // Bordas em vermelho bem escuro
    },
    numero: {
        fontSize: 90,
        color: '#FF0000',
        fontWeight: 'bold',
        // Efeito de brilho no número
        textShadowColor: 'rgba(255, 0, 0, 0.5)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 15,
    },
    buttonRow: {
        flexDirection: 'row',
        gap: 15,
        marginBottom: 20,
    },
    btn: {
        flex: 1,
        height: 75,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    btnMais: {
        backgroundColor: '#FF0000',
        shadowColor: '#FF0000',
        shadowOpacity: 0.4,
        shadowRadius: 10,
        elevation: 8,
    },
    btnMenos: {
        backgroundColor: '#1A1A1A',
        borderWidth: 1,
        borderColor: '#333',
    },
    btnText: {
        color: '#FFF',
        fontSize: 32,
        fontWeight: 'bold',
    },
    resetContainer: {
        width: '100%',
        padding: 15,
        alignItems: 'center',
        marginTop: 10,
    },
    resetText: {
        color: '#444', // Cinza escuro para não roubar a cena
        fontWeight: '800',
        fontSize: 13,
        letterSpacing: 1,
        textDecorationLine: 'underline',
    },
});
