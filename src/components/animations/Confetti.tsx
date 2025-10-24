import React, { useEffect } from 'react';
import { StyleSheet, Dimensions } from 'react-native';
import { Canvas, Circle, Group, useValue, runTiming, Easing } from '@shopify/react-native-skia';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
  size: number;
}

const COLORS = ['#FF3B30', '#FF9500', '#FFCC00', '#34C759', '#007AFF', '#5856D6', '#FF2D55'];

const createParticles = (count: number): Particle[] => {
  return Array.from({ length: count }, () => ({
    x: SCREEN_WIDTH / 2 + (Math.random() - 0.5) * 100,
    y: SCREEN_HEIGHT / 2,
    vx: (Math.random() - 0.5) * 10,
    vy: -Math.random() * 15 - 5,
    rotation: Math.random() * 360,
    rotationSpeed: (Math.random() - 0.5) * 10,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    size: Math.random() * 8 + 4,
  }));
};

interface ConfettiProps {
  particleCount?: number;
  onComplete?: () => void;
}

export const Confetti: React.FC<ConfettiProps> = ({
  particleCount = 50,
  onComplete,
}) => {
  const progress = useValue(0);
  const particles = React.useRef(createParticles(particleCount)).current;

  useEffect(() => {
    runTiming(progress, 1, {
      duration: 3000,
      easing: Easing.linear,
    }, () => {
      if (onComplete) {
        onComplete();
      }
    });
  }, []);

  return (
    <Canvas style={styles.canvas} pointerEvents="none">
      {particles.map((particle, index) => {
        const t = progress.current;
        const x = particle.x + particle.vx * t * 100;
        const y = particle.y + particle.vy * t * 100 + 0.5 * 980 * Math.pow(t * 3, 2);
        const rotation = particle.rotation + particle.rotationSpeed * t * 360;
        const opacity = Math.max(0, 1 - t);

        if (y > SCREEN_HEIGHT) return null;

        return (
          <Group key={index} transform={[{ translateX: x }, { translateY: y }, { rotate: rotation * (Math.PI / 180) }]} opacity={opacity}>
            <Circle cx={0} cy={0} r={particle.size} color={particle.color} />
          </Group>
        );
      })}
    </Canvas>
  );
};

const styles = StyleSheet.create({
  canvas: {
    ...StyleSheet.absoluteFillObject,
  },
});
