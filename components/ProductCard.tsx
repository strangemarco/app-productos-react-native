import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Producto } from "../services/api";

type Props = {
  producto: Producto;
  onPress: () => void;
};

export default function ProductCard({ producto, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.9} onPress={onPress}>
      <View style={styles.imageContainer}>
        <Image
          source={{
            uri:
              producto.imagenUrl?.trim() &&
              producto.imagenUrl !== "string"
                ? producto.imagenUrl
                : "https://via.placeholder.com/600x400.png?text=Producto",
          }}
          style={styles.image}
        />

        <View style={styles.badge}>
          <Text style={styles.badgeText}>{producto.categoria}</Text>
        </View>
      </View>

      <View style={styles.info}>
        <Text style={styles.nombre} numberOfLines={1}>
          {producto.nombre}
        </Text>

        <Text style={styles.descripcion} numberOfLines={2}>
          {producto.descripcion || "Producto disponible en el catálogo."}
        </Text>

        <View style={styles.footer}>
          <View>
            <Text style={styles.label}>Precio</Text>
            <Text style={styles.precio}>Bs. {producto.precio}</Text>
          </View>

          <View style={styles.stockBox}>
            <Text style={styles.stockLabel}>Stock</Text>
            <Text style={styles.stockValue}>{producto.stock}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    marginBottom: 20,
    overflow: "hidden",
    shadowColor: "#DC2626",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 1,
    borderColor: "#FECACA",
  },
  imageContainer: {
    position: "relative",
    backgroundColor: "#FEE2E2",
  },
  image: {
    width: "100%",
    height: 210,
    resizeMode: "cover",
    backgroundColor: "#FEE2E2",
  },
  badge: {
    position: "absolute",
    top: 14,
    left: 14,
    backgroundColor: "#991B1B",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  info: {
    padding: 16,
  },
  nombre: {
    fontSize: 22,
    fontWeight: "800",
    color: "#7F1D1D",
    marginBottom: 8,
  },
  descripcion: {
    fontSize: 14,
    color: "#7C2D12",
    lineHeight: 20,
    marginBottom: 16,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  label: {
    fontSize: 13,
    color: "#B91C1C",
    marginBottom: 4,
    fontWeight: "600",
  },
  precio: {
    fontSize: 28,
    fontWeight: "900",
    color: "#DC2626",
  },
  stockBox: {
    backgroundColor: "#FEF2F2",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
    minWidth: 85,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#FCA5A5",
  },
  stockLabel: {
    fontSize: 12,
    color: "#B91C1C",
    marginBottom: 2,
    fontWeight: "600",
  },
  stockValue: {
    fontSize: 20,
    fontWeight: "800",
    color: "#7F1D1D",
  },
});