import { useEffect, useRef } from "react";
import { Animated } from "react-native";

type AnimatedProps = {
  children: React.ReactNode;
  index: number;
};

const AnimatedTodoItem = ({ children, index }: AnimatedProps) => {
  const translateY = useRef(new Animated.Value(32)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 0,
        duration: 280,
        delay: index * 55,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 260,
        delay: index * 55,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View style={{ transform: [{ translateY }], opacity }}>
      {children}
    </Animated.View>
  );
};

export default AnimatedTodoItem;
