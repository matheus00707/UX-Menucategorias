import './App.css';
import { useState } from 'react';

function App() {
  const [activeMainItem, setActiveMainItem] = useState("Início");
  const [activeSubItem, setActiveSubItem] = useState("");

  const handleMainClick = (mainItem) => {
    setActiveMainItem(mainItem);
    setActiveSubItem(""); // Limpa subitem ao mudar o item principal
  };

  const handleSubClick = (mainItem, subItem) => {
    setActiveMainItem(mainItem);
    setActiveSubItem(subItem);
  };

  return (
    <div className="App">
      <nav>
        <ul className="menu">
          <li className={activeMainItem === "Início" ? "active" : ""}>
            <a href="#" onClick={() => handleMainClick("Início")}>Início</a>
          </li>

          <li className={`dropdown ${activeMainItem === "Produtos" ? "active" : ""}`}>
            <a href="#" onClick={() => handleMainClick("Produtos")}>Produtos</a>
            <ul className="submenu">
              {["Camisas", "Calçados", "Acessórios", "Eletrônicos"].map((item) => (
                <li key={item} className={activeSubItem === item ? "active-sub" : ""}>
                  <a href="#" onClick={() => handleSubClick("Produtos", item)}>{item}</a>
                </li>
              ))}
            </ul>
          </li>

          <li className={`dropdown ${activeMainItem === "Novidades" ? "active" : ""}`}>
            <a href="#" onClick={() => handleMainClick("Novidades")}>Novidades</a>
            <ul className="submenu">
              {["Lançamentos", "Coleção Atual", "Reabastecidos"].map((item) => (
                <li key={item} className={activeSubItem === item ? "active-sub" : ""}>
                  <a href="#" onClick={() => handleSubClick("Novidades", item)}>{item}</a>
                </li>
              ))}
            </ul>
          </li>

          <li className={`dropdown ${activeMainItem === "Mais Vendidos" ? "active" : ""}`}>
            <a href="#" onClick={() => handleMainClick("Mais Vendidos")}>Mais Vendidos</a>
            <ul className="submenu">
              {["Top 10", "Populares", "Tendências"].map((item) => (
                <li key={item} className={activeSubItem === item ? "active-sub" : ""}>
                  <a href="#" onClick={() => handleSubClick("Mais Vendidos", item)}>{item}</a>
                </li>
              ))}
            </ul>
          </li>

          <li className={`dropdown ${activeMainItem === "Similares" ? "active" : ""}`}>
            <a href="#" onClick={() => handleMainClick("Similares")}>Similares</a>
            <ul className="submenu">
              {["Produtos Relacionados", "Você Também Pode Gostar"].map((item) => (
                <li key={item} className={activeSubItem === item ? "active-sub" : ""}>
                  <a href="#" onClick={() => handleSubClick("Similares", item)}>{item}</a>
                </li>
              ))}
            </ul>
          </li>

          <li className={`dropdown ${activeMainItem === "Promoções" ? "active" : ""}`}>
            <a href="#" onClick={() => handleMainClick("Promoções")}>Promoções</a>
            <ul className="submenu">
              {["Descontos", "Queima de Estoque", "Frete Grátis"].map((item) => (
                <li key={item} className={activeSubItem === item ? "active-sub" : ""}>
                  <a href="#" onClick={() => handleSubClick("Promoções", item)}>{item}</a>
                </li>
              ))}
            </ul>
          </li>

          <li className={`dropdown ${activeMainItem === "Suporte" ? "active" : ""}`}>
            <a href="#" onClick={() => handleMainClick("Suporte")}>Suporte</a>
            <ul className="submenu">
              {["FAQ", "Fale Conosco"].map((item) => (
                <li key={item} className={activeSubItem === item ? "active-sub" : ""}>
                  <a href="#" onClick={() => handleSubClick("Suporte", item)}>{item}</a>
                </li>
              ))}
            </ul>
          </li>

          <li className={`dropdown ${activeMainItem === "Contato" ? "active" : ""}`}>
            <a href="#" onClick={() => handleMainClick("Contato")}>Contato</a>
            <ul className="submenu">
              {["Formulário", "Localização"].map((item) => (
                <li key={item} className={activeSubItem === item ? "active-sub" : ""}>
                  <a href="#" onClick={() => handleSubClick("Contato", item)}>{item}</a>
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </nav>

      <main>
        <h1>Bem-vindo ao nosso site!</h1>
        {activeSubItem ? (
          <p>Você está em: <strong>{activeMainItem} &gt; {activeSubItem}</strong></p>
        ) : (
          <p>Você está na seção: <strong>{activeMainItem}</strong></p>
        )}
      </main>
    </div>
  );
}

export default App;
