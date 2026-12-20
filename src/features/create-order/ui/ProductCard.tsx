import { categoryOf, photoForProduct, type CatalogProduct } from '@/entities/product'
import './ProductCard.css'

interface ProductCardProps {
  product: CatalogProduct
  quantity: number
  onQuantityChange: (quantity: number) => void
}

export function ProductCard({ product, quantity, onQuantityChange }: ProductCardProps) {
  const category = categoryOf(product.id)
  return (
    <article className="product-card card">
      <div className="product-art">
        <img
          src={photoForProduct(product.id)}
          alt=""
          width="720"
          height="720"
          loading={product.id > 2 ? 'lazy' : 'eager'}
          decoding="async"
        />
      </div>
      <div className="product-info">
        <span className="product-category">{category}</span>
        <h3>{product.name}</h3>
        <p>Цена и срок появятся после подбора поставщика.</p>
      </div>
      <div className="product-footer">
        <span>Ед. изм.: {product.unit}</span>
        {quantity ? (
          <div className="quantity-control">
            <button
              type="button"
              aria-label={`Уменьшить количество: ${product.name}`}
              onClick={() => onQuantityChange(quantity - 1)}
            >
              −
            </button>
            <input
              type="number"
              min="1"
              max="999"
              step="1"
              inputMode="numeric"
              aria-label={`Количество: ${product.name}`}
              value={quantity}
              onChange={(event) => onQuantityChange(Number(event.target.value))}
            />
            <button
              type="button"
              aria-label={`Увеличить количество: ${product.name}`}
              onClick={() => onQuantityChange(quantity + 1)}
            >
              +
            </button>
          </div>
        ) : (
          <button
            className="button button-outline"
            type="button"
            onClick={() => onQuantityChange(1)}
          >
            Добавить
          </button>
        )}
      </div>
    </article>
  )
}
