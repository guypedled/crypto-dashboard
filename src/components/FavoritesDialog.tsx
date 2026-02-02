// src/components/FavoritesDialog.tsx

import { useEffect, useState } from "react";
import ReactDOM from "react-dom";

import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import { setFavorites } from "../store/favoritesSlice";

import "./FavoritesDialog.css";

/*
  FavoritesDialog Component
  --------------------------
  🟢 Opens ONLY when user selects coin #6

  Requirements:
  ✅ Popup modal centered on screen
  ✅ User must remove ONE existing coin
  ✅ Confirm replaces removed coin with the new one
  ✅ Close works with ESC / Outside click / Button
*/

interface Props {
  onClose: () => void;
  currentSymbol: string;
}

const FavoritesDialog = ({ onClose, currentSymbol }: Props) => {
  const dispatch = useDispatch();

  // 🟢 Get current favorites list from Redux
  const favorites = useSelector((state: RootState) => state.favorites.ids);

  // 🟢 Track which coin user wants to remove
  const [selectedRemove, setSelectedRemove] = useState("");

  /*
    🟢 Close modal when ESC key is pressed
  */
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEsc);

    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  /*
    🟢 Confirm Replacement Logic:
    1. Remove selected coin
    2. Add new coin (6th coin)
    3. Update Redux store
    4. Close dialog
  */
  const handleConfirm = () => {
    if (!selectedRemove) return;

    const updatedFavorites = favorites.filter(
      (coin) => coin !== selectedRemove
    );

    updatedFavorites.push(currentSymbol);

    dispatch(setFavorites(updatedFavorites));

    onClose();
  };

  /*
    🟢 React Portal:
    Modal is rendered directly into document.body
    so it always appears centered and above everything.
  */
  return ReactDOM.createPortal(
    <div className="dialog-backdrop" onClick={onClose}>
      <div className="dialog-box" onClick={(e) => e.stopPropagation()}>
        {/* Title */}
        <h2>Maximum Coins Reached</h2>

        {/* Description */}
        <p className="dialog-text">
          You can select up to 5 coins for comparison.
          <br />
          To add this coin, please choose one to remove.
        </p>

        {/* 🟢 Radio Buttons List */}
        <div className="dialog-radio-list">
          {favorites.map((coin) => (
            <label key={coin} className="radio-item">
              <input
                type="radio"
                name="removeCoin"
                value={coin}
                checked={selectedRemove === coin}
                onChange={() => setSelectedRemove(coin)}
              />
              {coin}
            </label>
          ))}
        </div>

        {/* 🟢 Action Buttons */}
        <div className="dialog-actions">
          <button
            className="btn-confirm"
            disabled={!selectedRemove}
            onClick={handleConfirm}
          >
            Confirm
          </button>

          <button className="btn-close" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default FavoritesDialog;
