import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/api";
import ItemDetail from "./ItemDetail";
import NotFound from "./NotFound";

const ItemDetailContainer = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;
    setStatus("loading");
    getProductById(productId)
      .then((data) => {
        if (!active) return;
        setProduct(data);
        setStatus("ready");
        document.title = `${data.name} · ohm.`;
      })
      .catch(() => active && setStatus("error"));
    return () => {
      active = false;
    };
  }, [productId]);

  if (status === "error") return <NotFound />;

  if (status === "loading") {
    return (
      <div className="detail detail--skeleton wrap" aria-busy="true">
        <div className="detail__media" />
        <div>
          <div className="skeleton-line skeleton-line--title" />
          <div className="skeleton-line" />
          <div className="skeleton-line skeleton-line--short" />
        </div>
        <p className="visually-hidden">Cargando producto…</p>
      </div>
    );
  }

  return <ItemDetail product={product} />;
};

export default ItemDetailContainer;
