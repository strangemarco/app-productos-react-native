import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Toast from "react-native-toast-message";
import {
  Categoria,
  crearProducto,
  getCategorias,
  ImagenArchivo,
} from "../services/api";

export default function CrearProductoScreen() {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  const [categoriaId, setCategoriaId] = useState<number>(0);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [imagen, setImagen] = useState<ImagenArchivo | null>(null);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    cargarCategorias();
  }, []);

  async function cargarCategorias() {
    try {
      const data = await getCategorias();
      setCategorias(data);
    } catch (error) {
      console.log("Error al cargar categorías:", error);
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "No se pudieron cargar las categorías.",
      });
    }
  }

  async function seleccionarImagen() {
    const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permiso.granted) {
      Toast.show({
        type: "error",
        text1: "Permiso requerido",
        text2: "Debes permitir acceso a tus fotos.",
      });
      return;
    }

    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 0.8,
    });

    if (!resultado.canceled) {
      const asset = resultado.assets[0];

      setImagen({
        uri: asset.uri,
        name: asset.fileName || `foto_${Date.now()}.jpg`,
        type: asset.mimeType || "image/jpeg",
      });
    }
  }

  async function guardarProducto() {
    if (!nombre.trim() || !precio.trim() || !stock.trim() || categoriaId === 0) {
      Toast.show({
        type: "error",
        text1: "Campos incompletos",
        text2: "Completa nombre, precio, stock y categoría.",
      });
      return;
    }

    const precioNumero = Number(precio);
    const stockNumero = Number(stock);

    if (isNaN(precioNumero) || isNaN(stockNumero)) {
      Toast.show({
        type: "error",
        text1: "Datos inválidos",
        text2: "Precio y stock deben ser numéricos.",
      });
      return;
    }

    try {
      setGuardando(true);

      await crearProducto({
        nombre,
        descripcion,
        precio: precioNumero,
        stock: stockNumero,
        categoriaId,
        activo: true,
        imagen,
      });

      Toast.show({
        type: "success",
        text1: "Producto creado",
        text2: "Se registró correctamente en el catálogo.",
      });

      setTimeout(() => {
        router.replace("/(tabs)");
      }, 1200);
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Error al guardar",
        text2: "No se pudo crear el producto.",
      });
      console.log(error);
    } finally {
      setGuardando(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Nuevo producto</Text>
        <Text style={styles.subtitle}>Registra un producto desde la app</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Nombre</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej: Coca Cola 2L"
            value={nombre}
            onChangeText={setNombre}
          />

          <Text style={styles.label}>Descripción</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Describe el producto"
            value={descripcion}
            onChangeText={setDescripcion}
            multiline
          />

          <Text style={styles.label}>Precio</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej: 15"
            value={precio}
            onChangeText={setPrecio}
            keyboardType="numeric"
          />

          <Text style={styles.label}>Stock</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej: 20"
            value={stock}
            onChangeText={setStock}
            keyboardType="numeric"
          />

          <Text style={styles.label}>Categoría</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={categoriaId}
              onValueChange={(itemValue) => setCategoriaId(Number(itemValue))}
              style={styles.picker}
            >
              <Picker.Item label="Selecciona una categoría" value={0} />
              {categorias.map((item) => (
                <Picker.Item key={item.id} label={item.nombre} value={item.id} />
              ))}
            </Picker>
          </View>

          <Text style={styles.label}>Imagen</Text>
          <TouchableOpacity style={styles.imageButton} onPress={seleccionarImagen}>
            <Ionicons name="image-outline" size={18} color="#111827" />
            <Text style={styles.imageButtonText}>
              {imagen ? "Cambiar imagen" : "Seleccionar imagen"}
            </Text>
          </TouchableOpacity>

          {imagen && (
            <Image source={{ uri: imagen.uri }} style={styles.previewImage} />
          )}

          <TouchableOpacity
            style={[styles.button, guardando && styles.buttonDisabled]}
            onPress={guardarProducto}
            disabled={guardando}
          >
            <Ionicons name="save-outline" size={18} color="#FFFFFF" />
            <Text style={styles.buttonText}>
              {guardando ? "Guardando..." : "Guardar producto"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#FFF5F5",
    flexGrow: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: "900",
    color: "#7F1D1D",
    marginTop: 24,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "#B91C1C",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 26,
    fontWeight: "500",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 26,
    padding: 20,
    borderWidth: 1,
    borderColor: "#FECACA",
    shadowColor: "#DC2626",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#991B1B",
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: "#FEF2F2",
    borderWidth: 1.5,
    borderColor: "#FCA5A5",
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: "#7F1D1D",
    fontWeight: "500",
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: "top",
  },
  pickerContainer: {
    backgroundColor: "#FEF2F2",
    borderWidth: 1.5,
    borderColor: "#FCA5A5",
    borderRadius: 16,
    overflow: "hidden",
  },
  picker: {
    color: "#7F1D1D",
  },
  imageButton: {
    backgroundColor: "#FEF2F2",
    borderWidth: 1.5,
    borderColor: "#FCA5A5",
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  imageButtonText: {
    color: "#991B1B",
    fontSize: 15,
    fontWeight: "700",
  },
  previewImage: {
    width: "100%",
    height: 220,
    borderRadius: 18,
    marginTop: 14,
    backgroundColor: "#FEE2E2",
    borderWidth: 1,
    borderColor: "#FCA5A5",
  },
  button: {
    backgroundColor: "#DC2626",
    paddingVertical: 18,
    borderRadius: 18,
    marginTop: 26,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 10,
    shadowColor: "#DC2626",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 10,
    elevation: 5,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
    letterSpacing: 0.3,
  },
});