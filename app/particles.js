import { StyleSheet, Text, View } from 'react-native';
import { Canvas, Circle, Group, select } from '@shopify/react-native-skia';
import { useSharedValue, useFrameCallback } from "react-native-reanimated";

import LinkBar from '../components/LinkBar';
import { SafeAreaView } from 'react-native-safe-area-context';

const particles = () => {
    const width = 256;
    const height = 256;
    const r = width * 0.33;

    const circle = useSharedValue({ cx: 0, cy: 0, r: 10 });
    useFrameCallback(({ timeSinceFirstFrame }) => {
        "worklet";
        const t = timeSinceFirstFrame / 1000;
        circle.value = {
            cx: 100 + Math.cos(t) * 50,
            cy: 100 + Math.sin(t) * 50,
            r: 10 + (Math.sin(t * 2) + 1) * 5,
        };
    }, true);

    return (
        <SafeAreaView>
            <LinkBar />
            <View style={styles.container}>
                <Canvas style={{ width, height }}>
                    {/* <Circle cx={select(circle, "cx")} cy={select(circle, "cy")} r={select(circle, "r")} color="cyan" /> */}
                    <Group blendMode="multiply">
                        <Circle cx={r} cy={r} r={r} color="cyan" />
                        <Circle cx={width - r} cy={r} r={r} color="magenta" />
                        <Circle cx={width / 2} cy={width - r} r={r} color="yellow" />
                    </Group>
                </Canvas>
            </View>
        </SafeAreaView>

    );
}

const styles = StyleSheet.create({
    container: {
        //flex: 1,
        backgroundColor: 'gray',
        justifyContent: 'center',
        alignContent: 'center',
        padding: 100,
        margin: 10,
    }
}
);

export default particles;