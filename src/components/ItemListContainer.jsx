import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProducts } from "../services/api";
import { getCategory } from "../data/categories";
import ItemList from "./ItemList";
import Hero from "./Hero";
import CategoryGrid from "./CategoryGrid";
import NotFound from "./NotFound";

const ItemListContainer = () => {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const category = categoryId ? getCategory(categoryId) : null;

  useEffect(() => {
    let active = true;
    setLoading(true);
    getProducts(categoryId).then((data) => {
      if (active) {
        setProducts(data);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [categoryId]);

  useEffect(() => {
    document.title = category ? `${category.name} · ohm.` : "ohm. Tienda de tecnología";
  }, [category]);

  if (categoryId && !category) return <NotFound />;

  const Heading = category ? "h1" : "h2";

  return (
    <>
      {!category && <Hero />}
      {!category && <CategoryGrid />}

      <section className="catalog wrap" aria-labelledby="catalog-title" aria-busy={loading}>
        <header
          className={`catalog__head${category ? " catalog__head--category" : ""}`}
          style={category ? { "--tint": category.tint, "--band": category.band } : undefined}
        >
          <Heading id="catalog-title" className={category ? "display" : "section-title"}>
            {category ? category.name : "Todo el catálogo"}
          </Heading>
          <p className="catalog__count">
            {loading ? "Cargando productos…" : `${products.length} ${products.length === 1 ? "producto" : "productos"}`}
          </p>
        </header>
        <ItemList products={products} loading={loading} />
      </section>
    </>
  );
};

export default ItemListContainer;
