import React, { Component } from 'react';
import { View } from 'react-native';
import BiscoitoCard from './src/components/BiscoitoCard/BiscoitoCard';

class App extends Component {
    render() {
        return (
            <View style={{ flex: 1 }}>
                <BiscoitoCard />
            </View>
        );
    }
}

export default App;
