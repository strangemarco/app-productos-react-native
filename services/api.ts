export type Categoria = {
  id: number;
  nombre: string;
  activo: boolean;
};

export type Producto = {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  categoriaId: number;
  categoria: string;
  activo: boolean;
  imagenUrl?: string;
};

export type ImagenArchivo = {
  uri: string;
  name: string;
  type: string;
};

export type ProductoCrear = {
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  categoriaId: number;
  activo: boolean;
  imagen?: ImagenArchivo | null;
};

const API_URL = "http://192.168.0.7:5140/api";

export async function getCategorias(): Promise<Categoria[]> {
  const response = await fetch(`${API_URL}/Categorias`);

  if (!response.ok) {
    throw new Error("No se pudieron obtener las categorías");
  }

  return await response.json();
}

export async function getProductos(): Promise<Producto[]> {
  const response = await fetch(`${API_URL}/Productos`);

  if (!response.ok) {
    throw new Error("No se pudieron obtener los productos");
  }

  return await response.json();
}

export async function crearProducto(producto: ProductoCrear): Promise<Producto> {
  const formData = new FormData();

  formData.append("nombre", producto.nombre);
  formData.append("descripcion", producto.descripcion);
  formData.append("precio", producto.precio.toString());
  formData.append("stock", producto.stock.toString());
  formData.append("categoriaId", producto.categoriaId.toString());
  formData.append("activo", String(producto.activo));

  if (producto.imagen) {
    formData.append("imagen", {
      uri: producto.imagen.uri,
      name: producto.imagen.name,
      type: producto.imagen.type,
    } as any);
  }

  const response = await fetch(`${API_URL}/Productos`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("No se pudo crear el producto");
  }

  return await response.json();
}

export async function actualizarProducto(
  id: number,
  producto: ProductoCrear
): Promise<void> {
  const formData = new FormData();

  formData.append("nombre", producto.nombre);
  formData.append("descripcion", producto.descripcion);
  formData.append("precio", producto.precio.toString());
  formData.append("stock", producto.stock.toString());
  formData.append("categoriaId", producto.categoriaId.toString());
  formData.append("activo", String(producto.activo));

  if (producto.imagen) {
    formData.append("imagen", {
      uri: producto.imagen.uri,
      name: producto.imagen.name,
      type: producto.imagen.type,
    } as any);
  }

  const response = await fetch(`${API_URL}/Productos/${id}`, {
    method: "PUT",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("No se pudo actualizar el producto");
  }
}

export async function eliminarProducto(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/Productos/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("No se pudo eliminar el producto");
  }
}