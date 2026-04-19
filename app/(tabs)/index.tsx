import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import ProductCard from "../../components/ProductCard";
import { getProductos, Producto } from "../../services/api";

export default function HomeScreen() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [filtrados, setFiltrados] = useState<Producto[]>([]);
  const [busqueda, setBusqueda] = useState("");
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      cargarProductos();
    }, [])
  );

  async function cargarProductos() {
    try {
      setLoading(true);
      const data = await getProductos();
      setProductos(data);
      setFiltrados(data);
    } catch (error) {
      console.log("Error al cargar productos:", error);
    } finally {
      setLoading(false);
    }
  }

  function buscar(texto: string) {
    setBusqueda(texto);

    const resultado = productos.filter(
      (p) =>
        p.nombre.toLowerCase().includes(texto.toLowerCase()) ||
        p.categoria.toLowerCase().includes(texto.toLowerCase())
    );

    setFiltrados(resultado);
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Productos</Text>
          <Text style={styles.subtitle}>Consulta y registra productos</Text>
        </View>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push("/crear")}
        >
          <Ionicons name="add-circle-outline" size={18} color="#FFFFFF" />
          <Text style={styles.addButtonText}>Nuevo</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryLabel}>Total de productos</Text>
        <Text style={styles.summaryValue}>{productos.length}</Text>
      </View>

      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={20} color="#DC2626" />
        <TextInput
          placeholder="Buscar por nombre o categoría..."
          value={busqueda}
          onChangeText={buscar}
          style={styles.searchInput}
          placeholderTextColor="#9CA3AF"
        />
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#DC2626" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={filtrados}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <ProductCard
              producto={item}
              onPress={() =>
                router.push({
                  pathname: "/detalle",
                  params: {
                    producto: JSON.stringify(item),
                  },
                })
              }
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 24 }}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyTitle}>No hay productos</Text>
              <Text style={styles.emptyText}>
                Intenta con otra búsqueda o registra un nuevo producto.
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 10,
    backgroundColor: "#FFF5F5",
  },
  header: {
    marginTop: 52,
    marginBottom: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 34,
    fontWeight: "900",
    color: "#7F1D1D",
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: 14,
    color: "#B91C1C",
    marginTop: 6,
    fontWeight: "500",
  },
  addButton: {
    backgroundColor: "#DC2626",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 18,
    shadowColor: "#DC2626",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.28,
    shadowRadius: 10,
    elevation: 7,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 14,
    letterSpacing: 0.3,
  },
  summaryCard: {
    backgroundColor: "#DC2626",
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#DC2626",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
  },
  summaryLabel: {
    color: "#FEE2E2",
    fontSize: 14,
    marginBottom: 6,
  },
  summaryValue: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "900",
  },
  searchBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginBottom: 22,
    borderWidth: 1.5,
    borderColor: "#FCA5A5",
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#DC2626",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: "#7F1D1D",
    marginLeft: 10,
    paddingVertical: 12,
    fontWeight: "500",
  },
  emptyBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    paddingVertical: 30,
    paddingHorizontal: 24,
    marginTop: 36,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#FECACA",
    shadowColor: "#DC2626",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#991B1B",
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 14,
    color: "#B45309",
    textAlign: "center",
    lineHeight: 22,
    paddingHorizontal: 10,
  },
});