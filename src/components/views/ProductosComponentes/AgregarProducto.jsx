import React, { useEffect } from 'react'; 
import { useNavigate } from 'react-router-dom'; 
import { useProductos } from '../ProductosComponentes/hook/useProductos'; 

export const AgregarProducto = () => {
    const navigate = useNavigate();

    const { 
        formulario, 
        cargando,
        error,
        mensajeExito, 
        fileInputRef, 
        handleChange, 
        handleImageChange, 
        agregarProducto 
    } = useProductos();

    useEffect(() => {
        if (mensajeExito) {
            const timer = setTimeout(() => {
                navigate('/'); 
            }, 2000); 

            return () => clearTimeout(timer);
        }
    }, [mensajeExito, navigate]);

    return (
        <main className="contenedor">
            <h1>Agregar Nuevo Producto</h1>

            <div className="formulario-tarjeta">
                
                {mensajeExito && <div className="alerta-exito">{mensajeExito}</div>}
                {error && <div className="alerta-error">{error}</div>}

                {/* 3. Cambiamos handleSubmit por agregarProducto que viene del hook */}
                <form className="formulario-admin" onSubmit={agregarProducto}>
                    
                    <div className="campo-grupo">
                        <label>Nombre del Producto:</label>
                        <input 
                            className="formulario__campo" 
                            type="text" 
                            name="nombreProducto" 
                            placeholder="Ej. Camisa React" 
                            value={formulario.nombreProducto}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="campo-grupo">
                        <label>Descripción:</label>
                        <textarea 
                            className="formulario__campo" 
                            name="descripcion"
                            placeholder="Breve descripción del producto" 
                            value={formulario.descripcion}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="campo-grupo">
                        <label>Precio ($):</label>
                        <input 
                            className="formulario__campo" 
                            type="number" 
                            name="precio"
                            placeholder="Ej. 250" 
                            value={formulario.precio}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="campo-grupo ancho-completo">
                        <label>Imagen del Producto:</label>
                        <input 
                            ref={fileInputRef} 
                            className="formulario__campo" 
                            type="file" 
                            accept="image/*"
                            onChange={handleImageChange}
                        />
                    </div>

                    <input 
                        className="formulario__submit btn-guardar" 
                        type="submit" 
                        value={cargando ? "Guardando en BD..." : "Guardar Producto"} 
                        disabled={cargando} 
                    />
                </form>
            </div>
        </main>
    );
}