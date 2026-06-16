import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./telas/Home";
import Agenda from "./telas/Agenda";
import Contatos from "./telas/Contatos";
import Sobre from "./telas/Sobre";
import Perfil from "./telas/Perfil";
import Configuracoes from "./telas/Configuracoes";
import NotFound from "./telas/NotFound";
import Compromissos from "./telas/Compromissos";

const Rotas = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/agenda" element={<Agenda />} />
        <Route path="/contatos" element={<Contatos />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/configuracoes" element={<Configuracoes />} />
        <Route path="/compromissos" element={<Compromissos />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Rotas;