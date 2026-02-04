import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Apple, ChefHat, Sparkles, ArrowRight } from 'lucide-react';

const Pairings = () => {
  const pairings = [
    {
      cider: {
        name: 'Kingston Black Single Variety',
        style: 'Bittersharp, Vintage',
        abv: '7.2%',
        notes: 'Complex, balanced, with assertive tannins and bright acidity. Notes of bittersweet apple, hedgerow fruits, and a long, dry finish.',
      },
      curry: {
        name: 'Lamb Rogan Josh',
        region: 'Kashmir',
        spice: 'Medium',
        notes: 'Slow-braised lamb in aromatic Kashmiri chilli sauce. Rich, warming, with subtle sweetness from caramelised onions.',
      },
      why: 'The tannins in Kingston Black mirror the lamb\'s richness, while its acidity cuts through the yoghurt-based sauce. The subtle bitterness of the cider echoes the gentle warmth of Kashmiri chilli — hot in colour but not in heat.',
      occasion: 'Sunday lunch, special occasions',
    },
    {
      cider: {
        name: 'Dabinett Medium-Sweet',
        style: 'Bittersweet, Off-dry',
        abv: '5.5%',
        notes: 'Full-bodied and fruity with soft tannins. Honeyed sweetness balanced by gentle bitterness. Approachable and generous.',
      },
      curry: {
        name: 'Butter Chicken',
        region: 'Punjab/Delhi',
        spice: 'Mild',
        notes: 'Tender chicken in a rich, creamy tomato sauce finished with butter and cream. Sweet, tangy, and universally loved.',
      },
      why: 'Dabinett\'s natural sweetness complements the tomato\'s acidity, while its full body matches the cream\'s richness. The soft tannins gently cut through the butter without overwhelming the dish\'s delicate balance.',
      occasion: 'Midweek comfort, first-time pairings',
    },
    {
      cider: {
        name: 'Stoke Red & Brown\'s Apple Blend',
        style: 'Bittersharp/Sharp blend',
        abv: '6.8%',
        notes: 'Crisp and refreshing with prominent acidity. Bright apple character with a clean, dry finish. Quenching and versatile.',
      },
      curry: {
        name: 'Kerala Fish Curry',
        region: 'Kerala',
        spice: 'Medium-Hot',
        notes: 'Fresh fish in a tangy coconut and tamarind sauce. Bright with curry leaves and mustard seeds. Light yet flavourful.',
      },
      why: 'The blend\'s high acidity mirrors the tamarind\'s sourness, creating a harmonious conversation. The clean finish respects the fish\'s delicacy, while the crispness refreshes the palate between bites.',
      occasion: 'Summer dinners, seafood nights',
    },
    {
      cider: {
        name: 'Tremlett\'s Bitter Dry',
        style: 'Bittersweet, Tannic',
        abv: '6.5%',
        notes: 'Assertively tannic with deep colour. Robust and uncompromising, with notes of dried apple and a firm, astringent finish.',
      },
      curry: {
        name: 'Vindaloo',
        region: 'Goa',
        spice: 'Very Hot',
        notes: 'Fiery pork curry with vinegar tang and serious chilli heat. A Portuguese-Goan marriage of pork, spice, and acidity.',
      },
      why: 'Tremlett\'s Bitter\'s robust structure is one of the few ciders that can stand up to vindaloo\'s heat. The tannins create a coating effect that moderates the chilli burn, while the acidity matches the vinegar in the dish.',
      occasion: 'Curry challenges, adventurous evenings',
    },
    {
      cider: {
        name: 'Sweet Coppin & Yarlington Mill',
        style: 'Bittersweet, Sweet',
        abv: '4.8%',
        notes: 'Gentle and approachable with pronounced sweetness. Low tannin and acid, soft and rounded. Perfect session cider.',
      },
      curry: {
        name: 'Prawn Malai Curry',
        region: 'Bengal',
        spice: 'Mild',
        notes: 'Succulent prawns in a delicate coconut milk sauce. Perfumed with cardamom and bay leaf. Elegant simplicity.',
      },
      why: 'A pairing of elegance meeting elegance. The cider\'s sweetness echoes the natural sweetness of fresh prawns, while the gentle coconut in both creates a subtle bridge. Neither overpowers; both enhance.',
      occasion: 'Romantic dinners, refined evenings',
    },
    {
      cider: {
        name: 'Oak-Aged Farmhouse Blend',
        style: 'Mixed, Aged',
        abv: '7.5%',
        notes: 'Complex and layered from 12 months in oak. Notes of vanilla, apple skin, and subtle funk. Bone-dry with a long finish.',
      },
      curry: {
        name: 'Hyderabadi Biryani',
        region: 'Telangana',
        spice: 'Medium',
        notes: 'Layered rice and meat, slow-cooked with saffron and fried onions. Aromatic, rich, and ceremonial.',
      },
      why: 'The oak\'s vanilla notes complement the biryani\'s saffron, while the cider\'s complexity matches the dish\'s many layers. Both are dishes of patience and craftsmanship — they recognise each other.',
      occasion: 'Celebrations, special gatherings',
    },
  ];

  const generalPrinciples = [
    {
      title: 'Tannin Tames Heat',
      description: 'The astringent compounds in cider create a protective coating that moderates chilli heat. More tannin for hotter dishes.',
    },
    {
      title: 'Acid Mirrors Acid',
      description: 'Tamarind, tomato, and yoghurt-based curries pair well with high-acid ciders. The acidity creates harmony rather than contrast.',
    },
    {
      title: 'Sweetness Soothes',
      description: 'A touch of residual sugar can cool down a fiery dish and complement naturally sweet ingredients like coconut or caramelised onion.',
    },
    {
      title: 'Body Matches Body',
      description: 'Light ciders with light dishes, robust ciders with rich curries. A delicate fish curry doesn\'t want to compete with a tannic monster.',
    },
  ];

  return (
    <div data-testid="pairings-page" className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 md:py-28 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary">
              The Art of Pairing
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Cider & Curry Pairings
            </h1>
            <p className="text-lg text-secondary-foreground/80">
              The unlikely marriage of West Country cider and Indian cuisine. Here we present 
              our most successful pairings, refined through years of enthusiastic research 
              at FHUCeD gatherings.
            </p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-12 md:py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              The FHUCeD Pairing Principles
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Four simple rules guide our pairing philosophy. Master these, and you'll 
              never look at a curry and a cider the same way again.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {generalPrinciples.map((principle, index) => (
              <Card 
                key={principle.title}
                data-testid={`principle-${index}`}
                className="bg-card text-center hover:shadow-warm transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <span className="text-xl font-bold text-primary">{index + 1}</span>
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{principle.title}</h3>
                  <p className="text-sm text-muted-foreground">{principle.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pairings List */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Recommended Pairings
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Six pairings that showcase the range of possibilities when Somerset 
              apples meet the spices of the subcontinent.
            </p>
          </div>

          <div className="space-y-8">
            {pairings.map((pairing, index) => (
              <Card 
                key={index}
                data-testid={`pairing-${index}`}
                className="bg-card overflow-hidden hover:shadow-warm-lg transition-all"
              >
                <CardContent className="p-0">
                  <div className="grid lg:grid-cols-7 gap-0">
                    {/* Cider Column */}
                    <div className="lg:col-span-2 p-6 bg-primary/5 border-b lg:border-b-0 lg:border-r border-border">
                      <div className="flex items-center gap-2 mb-4">
                        <Apple className="w-5 h-5 text-primary" />
                        <span className="text-sm font-medium text-primary">Cider</span>
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-1">
                        {pairing.cider.name}
                      </h3>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="secondary" className="text-xs">
                          {pairing.cider.style}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {pairing.cider.abv}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {pairing.cider.notes}
                      </p>
                    </div>

                    {/* Why It Works Column */}
                    <div className="lg:col-span-3 p-6 flex flex-col justify-center">
                      <div className="flex items-center gap-2 mb-4">
                        <Sparkles className="w-5 h-5 text-amber-500" />
                        <span className="text-sm font-medium text-amber-600">Why It Works</span>
                      </div>
                      <p className="text-muted-foreground mb-4">
                        {pairing.why}
                      </p>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-muted-foreground">Best for:</span>
                        <Badge variant="outline">{pairing.occasion}</Badge>
                      </div>
                    </div>

                    {/* Curry Column */}
                    <div className="lg:col-span-2 p-6 bg-red-50/50 border-t lg:border-t-0 lg:border-l border-border">
                      <div className="flex items-center gap-2 mb-4">
                        <ChefHat className="w-5 h-5 text-red-500" />
                        <span className="text-sm font-medium text-red-500">Curry</span>
                      </div>
                      <h3 className="text-lg font-bold text-foreground mb-1">
                        {pairing.curry.name}
                      </h3>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="secondary" className="text-xs">
                          {pairing.curry.region}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {pairing.curry.spice}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {pairing.curry.notes}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experimentation Encouragement */}
      <section className="py-12 md:py-16 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
            The Best Pairing is Your Own
          </h2>
          <p className="text-secondary-foreground/80 mb-8">
            These pairings are starting points, not rules. The joy of FHUCeD is in 
            experimentation — trying that untried combination, discovering that your 
            favourite cider works brilliantly with that dish nobody expected. 
            Pour generously, taste curiously, and always keep notes.
          </p>
          <blockquote className="text-xl font-serif italic text-white/90">
            "The only bad pairing is the one you didn't try."
            <cite className="block text-secondary-foreground/60 mt-2 text-base not-italic">
              — FHUCeD Official Motto (Secondary)
            </cite>
          </blockquote>
        </div>
      </section>

      {/* Quick Reference */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
            Quick Pairing Reference
          </h2>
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

export default Pairings;
