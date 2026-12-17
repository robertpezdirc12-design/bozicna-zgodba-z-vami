import { OrderForm } from "@/components/OrderForm";
import { BRAND_NAME } from "@/lib/config";

export const metadata = {
  title: `Ustvari svoj film – ${BRAND_NAME}`,
};

export default function ObrazecPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12 md:py-16">
      <h1 className="font-display text-4xl text-cream md:text-5xl">Ustvari svoj božični film</h1>
      <p className="mt-3 text-cream/70">
        Izpolnite obrazec v treh korakih. Pred plačilom vidite brezplačen predogled.
      </p>
      <div className="mt-8">
        <OrderForm />
      </div>
    </div>
  );
}