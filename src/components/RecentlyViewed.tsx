import { Link } from "react-router-dom";
import { Clock } from "lucide-react";
import { useRecentlyViewed } from "@/hooks/useRecentlyViewed";

const RecentlyViewed = () => {
  const { items, clear } = useRecentlyViewed();

  if (items.length === 0) return null;

  return (
    <section className="py-12 border-t border-border">
      <div className="container">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-heading text-2xl font-bold flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" /> Recently viewed
          </h2>
          <button onClick={clear} className="text-xs text-muted-foreground hover:text-foreground transition-colors">
            Clear
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 snap-x">
          {items.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              className="shrink-0 w-36 snap-start bg-card rounded-xl border border-border p-3 hover:border-primary/40 transition-colors"
            >
              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="h-24 w-auto mx-auto object-contain mb-2"
              />
              <p className="text-xs font-semibold truncate">{item.name}</p>
              <p className="text-primary text-xs font-bold">KES {item.price.toLocaleString()}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentlyViewed;
