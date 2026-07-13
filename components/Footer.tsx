import Link from "next/link";
import { db, schema } from "@/db";

export default async function Footer() {
  const categories = await db.select().from(schema.categories).limit(4);

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h4>Tribuna.az</h4>
            <p>Azərbaycan və dünya futbolunu operativ, dəqiq və peşəkar şəkildə izləyən müstəqil idman platforması.</p>
          </div>
          <div>
            <h4>Kateqoriyalar</h4>
            <ul>
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/category/${c.slug}`}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Sayt</h4>
            <ul>
              <li><Link href="/about">Haqqımızda</Link></li>
              <li><Link href="/contact">Əlaqə</Link></li>
            </ul>
          </div>
          <div>
            <h4>Əlaqə</h4>
            <ul>
              <li>info@tribuna.az</li>
              <li>+994 12 000 00 00</li>
              <li>Bakı, Azərbaycan</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Tribuna.az — Bütün hüquqlar qorunur.</span>
          <span>Next.js + Neon Postgres</span>
        </div>
      </div>
    </footer>
  );
}
