import React from 'react';
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';


import imgLogo from '../img/logo.png'; 


import { Home } from '../components/views/Home'; 
import { Nosotros } from '../components/views/Nosotros'; 
import { DetalleProducto } from '../components/views/HomeComponents/DetalleProducto';
import { AgregarProducto } from '../components/views/ProductosComponentes/AgregarProducto';

export const MisRutas = () => {
    return (
        <BrowserRouter>
            <header className="header">
                <Link to="/">
                    <img className="header__logo" src={imgLogo} alt="Logotipo" />
                </Link>
            </header>

  
            <nav className="navegacion">
                <Link className="navegacion__enlace" to="/nosotros">Nosotros</Link>
                <Link className="navegacion__enlace" to="/">Tienda</Link>
                <Link className="navegacion__enlace" to="/agregar">Agregar Producto</Link>
            </nav>

            
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/home' element={<Home />} />
                <Route path='/nosotros' element={<Nosotros />} />
                <Route path='/agregar' element={<AgregarProducto/>} />
                <Route path='/producto/:id' element={<DetalleProducto />} />
            </Routes>
        </BrowserRouter>
    );
}