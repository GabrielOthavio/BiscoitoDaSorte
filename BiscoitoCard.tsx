import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

export default function BiscoitoCard() {
    const [tempo, setTempo] = useState<number>(0);
    const [tempoAnterior, setTempoAnterior] = useState<number>(0);
    const [rodando, setRodando] = useState<boolean>(false);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    useEffect(() => {
        if (rodando) {
            intervalRef.current = setInterval(() => {
                setTempo(t => t + 1);
            }, 1000);
        } else {
            if (intervalRef.current) clearInterval(intervalRef.current);
        }
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [rodando]);

    function iniciar(): void {
        setRodando(true);
    }

    function pausar(): void {
        setRodando(false);
    }

    function resetar(): void {
        setTempoAnterior(tempo);
        setRodando(false);
        setTempo(0);
        setRodando(true);
    }

    function formatarTempo(segundos: number): string {
        const m = Math.floor(segundos / 60).toString().padStart(2, '0');
        const s = (segundos % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    }

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 120 }}>⏱️</Text>
            <Text style={{ fontSize: 48 }}>{formatarTempo(tempo)}</Text>
            <View style={{ flexDirection: 'row', gap: 12, top: 24 }}>
                <TouchableOpacity onPress={iniciar}>
                    <Text>Iniciar</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={pausar}>
                    <Text>Pausar</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={resetar}>
                    <Text>Resetar</Text>
                </TouchableOpacity>
            </View>
            <br />
            <Text style={{ fontSize: 48 }}>{formatarTempo(tempoAnterior)}</Text>
        </View>
    );
}
