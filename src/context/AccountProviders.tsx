import App from "../App";
import FavProvider from "./FavContectProvider";
import CartProvider from "./CartContextProvider";
import { useAccountKey } from "./authSession";

export default function AccountProviders() {
  const account = useAccountKey();
  return <FavProvider key={account}><CartProvider><App /></CartProvider></FavProvider>;
}
