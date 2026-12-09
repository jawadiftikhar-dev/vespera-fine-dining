import { Link } from 'react-router-dom'
import { ArrowUpRight, Heart } from 'lucide-react'
import { usePageMeta } from '../lib/meta'
import { formatPrice } from '../lib/format'
import { getShopItem } from '../lib/commerce'
import { useStore } from '../context/StoreContext'
import { Img } from '../components/ui/Img'
import { Button } from '../components/ui/Button'
import { Eyebrow, StarMark } from '../components/ui/Eyebrow'
import { WishlistButton } from '../components/ui/WishlistButton'

export default function WishlistPage() {
  usePageMeta('Saved dishes', 'The dishes and provisions you have saved from Vespera.', { noindex: true })
  const { wishlist, user } = useStore()
  const items = wishlist.map((slug) => getShopItem(slug)).filter((item): item is NonNullable<typeof item> => Boolean(item))

  return (
    <section className="bg-ivory pb-20 pt-28 md:pb-28 md:pt-36">
      <div className="container-editorial">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-5">
          <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-ink-muted">
            <Link to="/" className="hover:text-ink">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink/70">Saved</span>
          </div>
          {user ? (
            <Link to="/account" className="text-[9px] uppercase tracking-[0.16em] text-ink-muted hover:text-ink">Your account</Link>
          ) : (
            <Link to="/account" className="text-[9px] uppercase tracking-[0.16em] text-ink-muted hover:text-ink">Sign in to keep this list</Link>
          )}
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Eyebrow>The list</Eyebrow>
            <h1 className="display mt-4 text-[clamp(3rem,6vw,5.6rem)]">
              The things
              <br />
              <em className="text-gold">you loved.</em>
            </h1>
            <p className="mt-5 max-w-lg text-[13px] leading-[1.9] text-ink-muted">
              A place to keep the dishes you want to eat again, and the provisions you want in the cupboard. Saved on
              this device, waiting for your next evening.
            </p>

            {items.length > 0 ? (
              <div className="mt-10 border-t border-ink/12">
                {items.map((item) => (
                  <div key={item.slug} className="grid grid-cols-[100px_1fr] gap-5 border-b border-ink/10 py-5 sm:grid-cols-[120px_1fr_auto] sm:items-center sm:gap-6">
                    <Link to={`/order/${item.slug}`} className="block">
                      <Img name={item.image} alt={item.name} className="aspect-square w-full" sizes="120px" />
                    </Link>
                    <div>
                      <p className="text-[8px] uppercase tracking-[0.16em] text-gold">{item.categoryLabel}</p>
                      <Link to={`/order/${item.slug}`} className="mt-1 block font-display text-[1.3rem] leading-tight hover:text-olive">{item.name}</Link>
                      <p className="mt-1 max-w-md text-[10.5px] leading-relaxed text-ink-muted">{item.description}</p>
                      <p className="mt-2 text-[11px] font-medium text-olive">{formatPrice(item.price)}</p>
                    </div>
                    <div className="col-start-2 flex items-center gap-3 sm:col-start-auto">
                      <WishlistButton slug={item.slug} name={item.name} />
                      <Link to={`/order/${item.slug}`} className="inline-flex items-center gap-2 border border-ink/15 px-4 py-2.5 text-[8px] font-semibold uppercase tracking-[0.16em] text-ink-muted transition-colors hover:border-ink hover:bg-ink hover:text-ivory">
                        View <ArrowUpRight size={11} strokeWidth={1.3} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-10 border border-dashed border-ink/20 px-6 py-14 text-center">
                <Heart size={22} strokeWidth={1.1} className="mx-auto text-gold" />
                <p className="mt-4 font-display text-3xl">Nothing saved yet.</p>
                <p className="mx-auto mt-2 max-w-sm text-[12px] leading-relaxed text-ink-muted">
                  Tap the heart on a dish or provision to keep it here. It will wait for you.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Button to="/menu" variant="solid">Browse the menu</Button>
                  <Button to="/order" variant="outline">The pantry</Button>
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-3 lg:col-start-10">
            <div className="sticky top-28">
              <div className="relative">
                <Img name="dish-sea-buckthorn" alt="Sea buckthorn tart from the winter menu" className="mx-auto aspect-[3/4] w-full max-w-[420px] lg:max-w-none" sizes="(max-width: 1024px) 100vw, 24vw" />
                <div className="absolute -bottom-4 -left-4 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-gold/40 bg-ivory">
                  <span className="font-display text-2xl">{items.length}</span>
                  <span className="text-[7px] uppercase tracking-[0.16em] text-ink-muted">saved</span>
                </div>
              </div>
              <div className="mt-8 border-t border-ink/12 pt-4">
                <StarMark className="h-3 w-3 text-gold" />
                <p className="mt-2 text-[10px] leading-relaxed text-ink-muted">
                  Your list lives in this browser. {user ? 'It is linked to your signed-in session.' : 'Sign in to make it part of your account.'}
                </p>
                {!user && <Link to="/account" className="mt-3 inline-block text-[8px] uppercase tracking-[0.16em] text-olive underline underline-offset-4">Sign in</Link>}
              </div>
              <Link to="/order" className="mt-6 inline-flex w-full items-center justify-between border border-ink/15 px-4 py-3 text-[8px] font-semibold uppercase tracking-[0.16em] text-ink-muted transition-colors hover:border-ink hover:text-ink">
                Order something new <ArrowUpRight size={11} strokeWidth={1.3} />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
