import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="relative h-[600px] bg-gray-100 overflow-hidden">
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1668365011614-9c4a49a0e89d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsaXZpbmclMjByb29tJTIwZnVybml0dXJlfGVufDF8fHx8MTc2ODE0MDE4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        alt="Modern living room furniture"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/30 flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-xl text-white">
            <h2 className="text-5xl font-bold mb-4">Transform Your Space</h2>
            <p className="text-xl mb-8">Discover modern furniture designs that blend style and comfort perfectly</p>
            <div className="flex gap-4">
              <Button size="lg" className="bg-white text-black hover:bg-gray-100">
                Shop Now
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
                View Collections
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
