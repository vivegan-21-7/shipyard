import Image from "next/image";
import Link from "next/link";
import Stars from "./Stars";
import { withBasePath, type Product } from "../data/products";

// The card takes one typed product as a prop. TypeScript checks every field.
export default function ProductCard({
  product,
  preload = false,
}: {
  product: Product;
  preload?: boolean;
}) {
  return (
    <Link href={`/products/${product.id}`} className="card-link-wrap">
      <article className="card">
        <div
          className="card-art"
          style={{
            background: `linear-gradient(135deg, ${product.accent}, ${product.accent2})`,
          }}
        >
          {product.badge && <span className="card-badge">{product.badge}</span>}
          <Image
            src={withBasePath(product.image)}
            alt={product.name}
            width={460}
            height={345}
            className="card-img"
            preload={preload}
            sizes="(max-width: 560px) 100vw, 230px"
          />
        </div>
        <div className="card-body">
          <span className="card-category">{product.category}</span>
          <h2 className="card-name">{product.name}</h2>
          <p className="card-tagline">{product.tagline}</p>
          <Stars rating={product.rating} />
          <div className="card-foot">
            <span className="card-price">${product.price}</span>
            <span className="card-cta" aria-hidden="true">
              View →
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
