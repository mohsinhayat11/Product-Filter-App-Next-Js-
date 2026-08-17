const ProductCard=({product})=>{
    return(
        <article className="product-card">
            <div className="product-image-wrapper">
                <img src={product.image} alt={product.name} className="product-image"/>
            </div>
            <div className="product-content">
                <span className="product-category">
                    {product.category}
                </span>
                <h2 className="product-name">
                    {product.name}
                </h2>
                <div className="product-footer">
                    <span className="product-price">
                        ${product.price.toFixed(2)}
                    </span>
                    <button className="product-button">
                        View Product
                    </button>

                </div>
            </div>
        </article>
    )
}
export default ProductCard;