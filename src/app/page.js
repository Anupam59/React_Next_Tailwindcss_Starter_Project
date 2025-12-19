import Button from "../components/ui/Button";
// import Button from "@/components/ui/Button";

export default function HomePage() {
    return (
        <div className="min-h-screen bg-muted flex items-center justify-center gap-4">
            <Button>Add to Cart</Button>
            <Button variant="secondary">Buy Now</Button>
            <Button variant="outline">Learn More</Button>
            <Button variant="outline" className="px-2 py-1 text-xs">Add to Cart</Button>
            <p>fds</p>
            <Button size="sm">Add to Cart</Button>
            <Button>Buy Now</Button>
            <Button size="lg" loading={true} variant="secondary">Checkout</Button>
        </div>
    );
}