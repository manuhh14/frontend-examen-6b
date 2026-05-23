import React from "react";

import { ContenidoHome } from "./HomeComponents/ContenidoHome";

export const Home = () => {
    return (
        <>
          
            <ContenidoHome />

            
            <footer className="footer">
                <p className="footer__texto">Front End Store - Todos los derechos Reservados.</p>
            </footer>
        </>
    );
}