import { motion } from "framer-motion";

export function Blob({ color = "#FFC857" }) {
  return <svg width="120" height="120" viewBox="0 0 120 120"><path fill={color} d="M60 12 C84 3 105 24 96 48 C119 60 102 92 76 84 C64 112 25 96 34 70 C8 61 19 24 47 30 C48 20 53 15 60 12Z" /></svg>;
}

export function FloatingShape({ children, x, y, delay = 0 }: any) {
  return (
    <motion.div
      className="pointer-events-auto absolute"
      style={{ left: x, top: y }}
      initial={{ opacity: 0, scale: 0.7, y: 18 }}
      animate={{ opacity: 1, scale: [1, 1.035, 1], y: [0, -10, 0], rotate: [0, 2, 0] }}
      whileHover={{ scale: 1.12, rotate: 8 }}
      transition={{ opacity: { duration: 0.4, delay }, scale: { duration: 5, repeat: Infinity }, y: { duration: 6, repeat: Infinity } }}
    >
      {children}
    </motion.div>
  );
}

export function ShapeField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <FloatingShape x="4%" y="16%" delay={0.1}><Blob color="#FFC857" /></FloatingShape>
      <FloatingShape x="88%" y="20%" delay={0.25}><Blob color="#FF3B14" /></FloatingShape>
      <FloatingShape x="8%" y="68%" delay={0.4}><Blob color="#44AEDC" /></FloatingShape>
    </div>
  );
}
