// app/(tabs)/myaccount.tsx
import { View, Text, StyleSheet } from 'react-native';

export default function MyAccountScreen() {
    return (
        <View style={styles.container}>
            <View style={[styles.box, styles.box1]}></View>
            <View style={[styles.box, styles.box2]}></View>
            <View style={[styles.box, styles.box3]}></View>
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        flexDirection:"row"
    },
    box: {
        width: 80,
        height: 80,
        backgroundColor: "#3446d0ff",
        borderWidth: 5,
        borderColor: "#f70202ff",


    },
    box1: {
        backgroundColor: "#000842ff"
    },
    box2: {
        backgroundColor: "#53b612ff"
    },
    box3: {
        backgroundColor: "#14ffe0ff"
    }
})