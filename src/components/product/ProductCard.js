import Button from "@/components/ui/Button";

export default function ProductCard({ product }) {
    return (
        <div className="border border-borderLight rounded-lg p-4 bg-white">

            {/* Image */}
            <div className="w-full h-48 bg-muted rounded mb-4 flex items-center justify-center">
                <span className="text-sm text-textSecondary">Image</span>
            </div>

            {/* Title */}
            <h3 className="text-lg font-medium mb-2">
                {product.title}
            </h3>

            {/* Price */}
            <p className="text-xl font-semibold text-primary mb-4">
                ৳ {product.price}
            </p>

            {/* Button */}
            <Button size="sm">
                Add to Cart
            </Button>
        </div>
    );
}
