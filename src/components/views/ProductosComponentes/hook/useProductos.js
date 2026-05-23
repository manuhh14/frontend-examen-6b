import { useState, useRef } from 'react';
import { useApi } from '../../../../api/useApi'; 

export const useProductos = () => {
    const { cargando, error, ejecutarPeticion } = useApi();
    
    // --- ESTADOS ---
    const [formulario, setFormulario] = useState({
        nombreProducto: '',
        descripcion: '',
        precio: ''
    });
    const [imagen, setImagen] = useState(null);
    const [mensajeExito, setMensajeExito] = useState('');
    const fileInputRef = useRef(null);
    
    // NUEVO ESTADO: Para guardar el arreglo de productos que viene de la BD
    const [productos, setProductos] = useState([]); 

    // --- MANEJADORES DE FORMULARIO ---
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormulario({ ...formulario, [name]: value });
    };

    const handleImageChange = (e) => {
        setImagen(e.target.files[0]);
    };

    const limpiarFormulario = () => {
        setFormulario({ nombreProducto: '', descripcion: '', precio: '' });
        setImagen(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    // --- FUNCIONES DE LA API ---
    
    const agregarProducto = async (e, onSuccess) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('nombreProducto', formulario.nombreProducto);
        formData.append('descripcion', formulario.descripcion);
        formData.append('precio', formulario.precio);
        if (imagen) formData.append('imagen', imagen);

        try {
            await ejecutarPeticion({
                method: 'POST',
                url: '/crearProducto', 
                data: formData,
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            setMensajeExito('¡Producto agregado correctamente!');
            limpiarFormulario();
            
            if (onSuccess) {
                onSuccess();
            }
            
            setTimeout(() => setMensajeExito(''), 3000);
        } catch (err) {
            console.error("Error capturado en useProductos");
        }
    };

    // NUEVA FUNCIÓN: Traer todos los productos
    const obtenerProductos = async () => {
        try {
            const data = await ejecutarPeticion({
                method: 'GET',
                url: '/obtenerProductos' 
            });
            // data es el JSON que responde tu backend con todos los productos
            setProductos(data); 
        } catch (err) {
            console.error("Error al cargar los productos");
        }
    };

    return {
        // Estados
        formulario,
        productos, // <-- No olvides exportarlo
        cargando,
        error,
        mensajeExito,
        fileInputRef,
        // Funciones
        handleChange,
        handleImageChange,
        agregarProducto,
        obtenerProductos // <-- Exportamos la nueva función
    };
};