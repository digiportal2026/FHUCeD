import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Apple, ChefHat, Sparkles, ArrowRight } from 'lucide-react';

const Pairings = () => {
  return (
    <div data-testid="pairings-page" className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 md:py-28 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary">The Art of Pairing</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">Cider & Curry Pairings</h1>
            <p className="text-lg text-secondary-foreground/80">
              The unlikely marriage of West Country cider and Indian cuisine. Here we present our most successful pairings.
            </p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-12 md:py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">The FHUCeD Pairing Principles</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Four simple rules guide our pairing philosophy.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <PrincipleCard num={1} title="Tannin Tames Heat" desc="Astringent compounds create a protective coating that moderates chilli heat." />
            <PrincipleCard num={2} title="Acid Mirrors Acid" desc="Tamarind, tomato, and yoghurt-based curries pair well with high-acid ciders." />
            <PrincipleCard num={3} title="Sweetness Soothes" desc="Residual sugar can cool down fiery dishes and complement coconut." />
            <PrincipleCard num={4} title="Body Matches Body" desc="Light ciders with light dishes, robust ciders with rich curries." />
          </div>
        </div>
      </section>

      {/* Pairings List */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">Recommended Pairings</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Six pairings that showcase the range of possibilities.</p>
          </div>

          <div className="space-y-8">
            <PairingCard idx={0} cider="Kingston Black Single Variety" cStyle="Bittersharp, Vintage, 7.2%" curry="Lamb Rogan Josh" cRegion="Kashmir, Medium" why="Tannins mirror the lamb's richness, acidity cuts through yoghurt-based sauce." occasion="Sunday lunch" />
            <PairingCard idx={1} cider="Dabinett Medium-Sweet" cStyle="Bittersweet, Off-dry, 5.5%" curry="Butter Chicken" cRegion="Punjab, Mild" why="Natural sweetness complements tomato, full body matches the cream's richness." occasion="Midweek comfort" />
            <PairingCard idx={2} cider="Stoke Red & Brown's Apple" cStyle="Bittersharp/Sharp blend, 6.8%" curry="Kerala Fish Curry" cRegion="Kerala, Medium-Hot" why="High acidity mirrors tamarind's sourness. Clean finish respects fish's delicacy." occasion="Summer dinners" />
            <PairingCard idx={3} cider="Tremlett's Bitter Dry" cStyle="Bittersweet, Tannic, 6.5%" curry="Vindaloo" cRegion="Goa, Very Hot" why="Robust structure stands up to vindaloo's heat. Tannins moderate chilli burn." occasion="Adventurous evenings" />
            <PairingCard idx={4} cider="Sweet Coppin & Yarlington Mill" cStyle="Bittersweet, Sweet, 4.8%" curry="Prawn Malai Curry" cRegion="Bengal, Mild" why="Elegance meeting elegance. Sweetness echoes natural prawn sweetness." occasion="Romantic dinners" />
            <PairingCard idx={5} cider="Oak-Aged Farmhouse Blend" cStyle="Mixed, Aged, 7.5%" curry="Hyderabadi Biryani" cRegion="Telangana, Medium" why="Oak's vanilla complements saffron. Complexity matches dish's many layers." occasion="Celebrations" />
          </div>
        </div>
      </section>

      {/* Experimentation Encouragement */}
      <section className="py-12 md:py-16 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">The Best Pairing is Your Own</h2>
          <p className="text-secondary-foreground/80 mb-8">
            These pairings are starting points, not rules. The joy of FHUCeD is in experimentation.
          </p>
          <blockquote className="text-xl font-serif italic text-white/90">
            "The only bad pairing is the one you didn't try."
            <cite className="block text-secondary-foreground/60 mt-2 text-base not-italic">— FHUCeD Official Motto (Secondary)</cite>
          </blockquote>
        </div>
      </section>

      {/* Quick Reference */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Quick Pairing Reference</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-card">
              <CardContent className="p-6">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <span className="text-red-500">Hot Curries</span>
                  <ArrowRight className="w-4 h-4" />
                  <span className="text-primary">Tannic Ciders</span>
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Vindaloo → Tremlett's Bitter, Kingston Black</li>
                  <li>• Chettinad → Bittersharp blends</li>
                  <li>• Kolhapuri → Full-bodied farmhouse cider</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="bg-card">
              <CardContent className="p-6">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <span className="text-amber-600">Creamy Curries</span>
                  <ArrowRight className="w-4 h-4" />
                  <span className="text-primary">Fruity Ciders</span>
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Butter Chicken → Dabinett, Yarlington Mill</li>
                  <li>• Korma → Medium-sweet blends</li>
                  <li>• Dal Makhani → Soft, off-dry ciders</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="bg-card">
              <CardContent className="p-6">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <span className="text-blue-500">Fish Curries</span>
                  <ArrowRight className="w-4 h-4" />
                  <span className="text-primary">Crisp Ciders</span>
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Kerala Fish → Brown's Apple blends</li>
                  <li>• Bengali Hilsa → High-acid sharps</li>
                  <li>• Goan Prawn → Light, refreshing ciders</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="bg-card">
              <CardContent className="p-6">
                <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                  <span className="text-purple-500">Rich & Complex</span>
                  <ArrowRight className="w-4 h-4" />
                  <span className="text-primary">Aged Ciders</span>
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Biryani → Oak-aged vintage ciders</li>
                  <li>• Xacuti → Bottle-conditioned blends</li>
                  <li>• Slow-cooked lamb → Complex bittersharp</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

const PrincipleCard = ({ num, title, desc }) => (
  <Card data-testid={`principle-${num - 1}`} className="bg-card text-center hover:shadow-warm transition-shadow">
    <CardContent className="p-6">
      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
        <span className="text-xl font-bold text-primary">{num}</span>
      </div>
      <h3 className="font-bold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{desc}</p>
    </CardContent>
  </Card>
);

const PairingCard = ({ idx, cider, cStyle, curry, cRegion, why, occasion }) => (
  <Card data-testid={`pairing-${idx}`} className="bg-card overflow-hidden hover:shadow-warm-lg transition-all">
    <CardContent className="p-0">
      <div className="grid lg:grid-cols-7 gap-0">
        <div className="lg:col-span-2 p-6 bg-primary/5 border-b lg:border-b-0 lg:border-r border-border">
          <div className="flex items-center gap-2 mb-4">
            <Apple className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-primary">Cider</span>
          </div>
          <h3 className="text-lg font-bold text-foreground mb-1">{cider}</h3>
          <Badge variant="secondary" className="text-xs">{cStyle}</Badge>
        </div>
        <div className="lg:col-span-3 p-6 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <span className="text-sm font-medium text-amber-600">Why It Works</span>
          </div>
          <p className="text-muted-foreground mb-4">{why}</p>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Best for:</span>
            <Badge variant="outline">{occasion}</Badge>
          </div>
        </div>
        <div className="lg:col-span-2 p-6 bg-red-50/50 border-t lg:border-t-0 lg:border-l border-border">
          <div className="flex items-center gap-2 mb-4">
            <ChefHat className="w-5 h-5 text-red-500" />
            <span className="text-sm font-medium text-red-500">Curry</span>
          </div>
          <h3 className="text-lg font-bold text-foreground mb-1">{curry}</h3>
          <Badge variant="secondary" className="text-xs">{cRegion}</Badge>
        </div>
      </div>
    </CardContent>
  </Card>
);

export default Pairings;
