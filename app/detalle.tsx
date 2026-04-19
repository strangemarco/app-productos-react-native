 import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Toast from "react-native-toast-message";
import { eliminarProducto, Producto } from "../services/api";

export default function DetalleScreen() {
  const params = useLocalSearchParams();
  const productoParam = Array.isArray(params.producto)
    ? params.producto[0]
    : params.producto;

  if (!productoParam) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFoundText}>No se encontró el producto.</Text>
      </View>
    );
  }

  const data: Producto = JSON.parse(productoParam);

  function irAEditar() {
    router.push({
      pathname: "/editar",
      params: {
        producto: JSON.stringify(data),
      },
    });
  }

  function confirmarEliminar() {
    Alert.alert(
      "Eliminar producto",
      `¿Deseas eliminar "${data.nombre}"?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: async () => {
            try {
              await eliminarProducto(data.id);

              Toast.show({
                type: "success",
                text1: "Producto eliminado",
                text2: "Se eliminó correctamente del catálogo.",
              });

              setTimeout(() => {
                router.replace("/(tabs)");
              }, 1200);
            } catch (error) {
              console.log(error);

              Toast.show({
                type: "error",
                text1: "Error al eliminar",
                text2: "No se pudo eliminar el producto.",
              });
            }
          },
        },
      ]
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.imageWrapper}>
        <Image
          source={{
            uri:
              data.imagenUrl?.trim() && data.imagenUrl !== "string"
                ? data.imagenUrl
                : "https://via.placeholder.com/600x400.png?text=Producto",
          }}
          style={styles.image}
        />

        <View style={styles.badge}>
          <Text style={styles.badgeText}>{data.categoria}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.nombre}>{data.nombre}</Text>
        <Text style={styles.precio}>Bs. {data.precio}</Text>

        <View style={styles.infoCard}>
          <Text style={styles.infoText}>
            <Text style={styles.infoLabel}>Categoría: </Text>
            {data.categoria}
          </Text>
          <Text style={styles.infoText}>
            <Text style={styles.infoLabel}>Stock: </Text>
            {data.stock}
          </Text>
          <Text style={styles.infoText}>
            <Text style={styles.infoLabel}>Estado: </Text>
            {data.activo ? "Activo" : "Inactivo"}
          </Text>
        </View>

        <Text style={styles.subtitle}>Descripción</Text>
        <Text style={styles.descripcion}>
          {data.descripcion || "Sin descripción registrada."}
        </Text>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.editButton} onPress={irAEditar}>
            <Ionicons name="create-outline" size={18} color="#FFFFFF" />
            <Text style={styles.editButtonText}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.deleteButton}
            onPress={confirmarEliminar}
          >
            <Ionicons name="trash-outline" size={18} color="#FFFFFF" />
            <Text style={styles.deleteButtonText}>Eliminar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF5F5",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF5F5",
  },
  notFoundText: {
    fontSize: 16,
    color: "#991B1B",
    fontWeight: "600",
  },
  imageWrapper: {
    position: "relative",
    backgroundColor: "#FEE2E2",
  },
  image: {
    width: "100%",
    height: 280,
    backgroundColor: "#FEE2E2",
  },
  badge: {
    position: "absolute",
    top: 18,
    left: 18,
    backgroundColor: "#991B1B",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  content: {
    padding: 20,
  },
  nombre: {
    fontSize: 30,
    fontWeight: "900",
    color: "#7F1D1D",
    marginBottom: 8,
  },
  precio: {
    fontSize: 26,
    color: "#DC2626",
    fontWeight: "900",
    marginBottom: 18,
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: "#FECACA",
    shadowColor: "#DC2626",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  infoText: {
    fontSize: 15,
    color: "#7C2D12",
    marginBottom: 8,
  },
  infoLabel: {
    fontWeight: "800",
    color: "#991B1B",
  },
  subtitle: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 10,
    color: "#7F1D1D",
  },
  descripcion: {
    fontSize: 16,
    color: "#7C2D12",
    lineHeight: 24,
  },
  actions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 28,
  },
  editButton: {
    flex: 1,
    backgroundColor: "#991B1B",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    shadowColor: "#991B1B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 4,
  },
  editButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  deleteButton: {
    flex: 1,
    backgroundColor: "#DC2626",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    shadowColor: "#DC2626",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 4,
  },
  deleteButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
});