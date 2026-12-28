import { getCollectionData } from '@/lib/data';
import ProductCard from '@/components/ProductCard';

export const metadata = {
  title: "Ammunition & Reloading Supplies in Mohnton, PA",
  description: "Bulk range ammo, premium match cartridges, and precision ammunition in Mohnton, PA. Serving Reading, Birdsboro, and Berks County area shooters.",
};

export const dynamic = "force-dynamic";

export default async function AmmunitionPage() {
  const products = await getCollectionData('ammunition');

  return (
    <div className="pt-14 md:pt-20 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-4">
            Ammunition
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            From bulk range ammo to premium match-grade cartridges, we carry a wide selection of calibers for shooters in Mohnton, Birdsboro, Reading, and the surrounding Berks County area.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.length > 0 ? (
            products.map((product) => (
              <ProductCard key={product.slug} item={product} />
            ))
          ) : (
            <div className="col-span-full py-20 text-center border border-dashed border-white/10 rounded-2xl">
               <p className="text-muted-foreground">Our current ammunition inventory is being updated. Please check back soon.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
