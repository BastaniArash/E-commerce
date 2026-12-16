import { useContext } from "react";
import { FavContext } from "./FavContext";
export const useFavContext = () => {
  const context = useContext(FavContext);
  if (!context) throw new Error("useFavContext requires its provider");
  return context;
};
