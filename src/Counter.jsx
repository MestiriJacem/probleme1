import { useState } from 'react'
import './Counter.css'

/**
 * Composant Counter - Compteur avec limites
 * 
 * Ce composant affiche un compteur avec deux boutons :
 * - Un bouton + pour augmenter la valeur
 * - Un bouton - pour diminuer la valeur
 * 
 * La valeur est limitée entre 0 et 10 inclusivement.
 */
function Counter() {
  // useState : Hook React pour gérer l'état du compteur
  // La valeur initiale est 0
  // count : la valeur actuelle du compteur
  // setCount : fonction pour mettre à jour la valeur du compteur
  const [count, setCount] = useState(0)

  /**
   * Fonction pour augmenter la valeur du compteur
   * Vérifie que la valeur ne dépasse pas 10 avant d'incrémenter
   */
  const handleIncrement = () => {
    // Condition : on vérifie que count est inférieur à 10
    // Si count < 10, on peut augmenter la valeur
    // Sinon, on ne fait rien (la valeur reste à 10)
    if (count < 10) {
      // setCount met à jour l'état avec la nouvelle valeur
      // On utilise count + 1 pour incrémenter
      setCount(count + 1)
    }
    // Si count >= 10, la fonction se termine sans modifier l'état
    // Cela empêche la valeur de dépasser la limite supérieure
  }

  /**
   * Fonction pour diminuer la valeur du compteur
   * Vérifie que la valeur ne descend pas en dessous de 0 avant de décrémenter
   */
  const handleDecrement = () => {
    // Condition : on vérifie que count est supérieur à 0
    // Si count > 0, on peut diminuer la valeur
    // Sinon, on ne fait rien (la valeur reste à 0)
    if (count > 0) {
      // setCount met à jour l'état avec la nouvelle valeur
      // On utilise count - 1 pour décrémenter
      setCount(count - 1)
    }
    // Si count <= 0, la fonction se termine sans modifier l'état
    // Cela empêche la valeur de descendre en dessous de la limite inférieure
  }

  // Rendu du composant
  return (
    <div className="counter-container">
      {/* Conteneur principal centré sur la page */}
      
      {/* Affichage de la valeur au centre */}
      <div className="counter-value">
        {count}
      </div>

      {/* Conteneur des boutons */}
      <div className="counter-buttons">
        {/* Bouton - pour diminuer la valeur */}
        {/* onClick : événement déclenché au clic sur le bouton */}
        {/* handleDecrement : fonction appelée lors du clic */}
        <button 
          className="counter-button decrement-button"
          onClick={handleDecrement}
          // Désactiver le bouton si count est à 0 (amélioration UX)
          disabled={count === 0}
        >
          –
        </button>

        {/* Bouton + pour augmenter la valeur */}
        {/* onClick : événement déclenché au clic sur le bouton */}
        {/* handleIncrement : fonction appelée lors du clic */}
        <button 
          className="counter-button increment-button"
          onClick={handleIncrement}
          // Désactiver le bouton si count est à 10 (amélioration UX)
          disabled={count === 10}
        >
          +
        </button>
      </div>
    </div>
  )
}

export default Counter

