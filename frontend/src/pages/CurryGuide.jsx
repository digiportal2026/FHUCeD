import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Flame } from 'lucide-react';

const SpiceIndicator = ({ level }) => (
  <div className="flex items-center gap-1">
    {[1, 2, 3, 4, 5].map((i) => (
      <Flame key={i} className={`w-4 h-4 ${i <= level ? 'text-red-500 fill-red-500' : 'text-gray-300'}`} />
    ))}
  </div>
);

const DishCard = ({ name, origin, spice, desc, ingredients, pairing }) => (
  <Card data-testid={`dish-${name.toLowerCase().replace(/\s/g, '-')}`} className="bg-card hover:shadow-warm-lg transition-all">
    <CardHeader className="pb-2">
      <div className="flex justify-between items-start">
        <div>
          <CardTitle className="text-xl">{name}</CardTitle>
          <p className="text-sm text-muted-foreground">{origin}</p>
        </div>
        <SpiceIndicator level={spice} />
      </div>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-muted-foreground mb-4">{desc}</p>
      <div className="mb-4">
        <p className="text-xs font-medium text-foreground mb-2">Key Ingredients</p>
        <div className="flex flex-wrap gap-2">
          {ingredients.split(', ').map((ing) => (
            <Badge key={ing} variant="secondary" className="text-xs">{ing}</Badge>
          ))}
        </div>
      </div>
      <div className="bg-primary/5 rounded-md p-3 border border-primary/20">
        <p className="text-xs text-foreground">
          <span className="font-semibold text-primary">FHUCeD Pairing:</span>
          <span className="text-muted-foreground ml-1">{pairing}</span>
        </p>
      </div>
    </CardContent>
  </Card>
);

const CurryGuide = () => {
  const [activeRegion, setActiveRegion] = useState('north');

  return (
    <div data-testid="curry-guide-page" className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 md:py-28 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary">Regional Guide</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">Indian Curry Guide</h1>
            <p className="text-lg text-secondary-foreground/80">
              India's culinary landscape is as diverse as its geography. Each region offers 
              unique flavours that pair differently with cider.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1742197003471-fa7772f502cf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjdXJyeSUyMGRpc2hlcyUyMHJ1c3RpYyUyMHRhYmxlfGVufDB8fHx8MTc3MDIwOTkzOHww&ixlib=rb-4.1.0&q=85" alt="Indian curry dishes" className="rounded-lg shadow-warm-lg" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">A Subcontinent of Flavours</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  The term "curry" is a British colonial simplification of an extraordinarily 
                  complex culinary tradition. What we call curry encompasses thousands of distinct dishes.
                </p>
                <p>
                  At FHUCeD, we've found that understanding regional differences is key to 
                  successful cider pairing. Explore the four corners of India through our guide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Tabs */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={activeRegion} onValueChange={setActiveRegion} className="w-full">
            <TabsList data-testid="region-tabs" className="grid w-full grid-cols-2 md:grid-cols-4 mb-8 bg-muted h-auto">
              <TabsTrigger value="north" data-testid="tab-north" className="py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">North India</TabsTrigger>
              <TabsTrigger value="south" data-testid="tab-south" className="py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">South India</TabsTrigger>
              <TabsTrigger value="east" data-testid="tab-east" className="py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">East India</TabsTrigger>
              <TabsTrigger value="west" data-testid="tab-west" className="py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">West India</TabsTrigger>
            </TabsList>

            <TabsContent value="north" data-testid="content-north">
              <div className="mb-8 p-6 bg-card rounded-lg border border-border">
                <h3 className="text-xl font-bold text-foreground mb-2">North India</h3>
                <p className="text-muted-foreground">Rich, creamy, and aromatic. Dairy-based sauces, tandoor cooking, warming spices.</p>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <DishCard name="Butter Chicken" origin="Delhi/Punjab" spice={2} desc="Tender chicken in velvety tomato and butter sauce." ingredients="Tomato, Butter, Cream, Kasuri Methi" pairing="Medium-sweet Dabinett-based cider." />
                <DishCard name="Rogan Josh" origin="Kashmir" spice={3} desc="Slow-braised lamb in Kashmiri chilli sauce." ingredients="Lamb, Kashmiri Chilli, Yoghurt, Fennel" pairing="Kingston Black single variety." />
                <DishCard name="Dal Makhani" origin="Punjab" spice={1} desc="Black lentils simmered overnight with butter and cream." ingredients="Urad Dal, Rajma, Butter, Cream" pairing="Yarlington Mill based cider." />
                <DishCard name="Palak Paneer" origin="North India" spice={2} desc="Fresh cheese in vibrant spinach sauce." ingredients="Spinach, Paneer, Cream, Cumin" pairing="Sharp cider with good acidity." />
              </div>
            </TabsContent>

            <TabsContent value="south" data-testid="content-south">
              <div className="mb-8 p-6 bg-card rounded-lg border border-border">
                <h3 className="text-xl font-bold text-foreground mb-2">South India</h3>
                <p className="text-muted-foreground">Coconut, curry leaves, coastal influences. Lighter, tangier, often seafood.</p>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <DishCard name="Kerala Fish Curry" origin="Kerala" spice={3} desc="Fresh fish in tangy coconut and tamarind sauce." ingredients="Fish, Coconut Milk, Tamarind, Curry Leaves" pairing="Brown's Apple blend." />
                <DishCard name="Chettinad Chicken" origin="Tamil Nadu" spice={4} desc="Fiery speciality with freshly ground spices." ingredients="Chicken, Black Pepper, Star Anise, Coconut" pairing="Robust bittersharp blend." />
                <DishCard name="Sambar" origin="South India" spice={2} desc="Tangy lentil stew with vegetables." ingredients="Toor Dal, Tamarind, Sambar Powder" pairing="Dry, tannic farmhouse cider." />
                <DishCard name="Hyderabadi Biryani" origin="Telangana" spice={3} desc="Layered rice and meat with saffron." ingredients="Basmati Rice, Meat, Saffron, Mint" pairing="Complex aged cider with oak notes." />
              </div>
            </TabsContent>

            <TabsContent value="east" data-testid="content-east">
              <div className="mb-8 p-6 bg-card rounded-lg border border-border">
                <h3 className="text-xl font-bold text-foreground mb-2">East India</h3>
                <p className="text-muted-foreground">Subtle, sweet, mustard-laden. Bengali fish preparations and panch phoron.</p>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <DishCard name="Shorshe Ilish" origin="Bengal" spice={2} desc="Hilsa fish in pungent mustard sauce." ingredients="Hilsa Fish, Mustard Paste, Turmeric" pairing="Crisp, acidic cider." />
                <DishCard name="Kosha Mangsho" origin="Bengal" spice={3} desc="Slow-cooked mutton with caramelised onions." ingredients="Mutton, Onions, Ginger, Cumin" pairing="Tremlett's Bitter based cider." />
                <DishCard name="Chingri Malai Curry" origin="Bengal" spice={1} desc="Prawns in delicate coconut milk sauce." ingredients="Prawns, Coconut Milk, Cardamom" pairing="Medium-sweet cider." />
                <DishCard name="Luchi with Aloor Dom" origin="Bengal" spice={2} desc="Puffy fried bread with spiced potatoes." ingredients="Flour, Potatoes, Cumin, Ghee" pairing="Sweet Coppin blend." />
              </div>
            </TabsContent>

            <TabsContent value="west" data-testid="content-west">
              <div className="mb-8 p-6 bg-card rounded-lg border border-border">
                <h3 className="text-xl font-bold text-foreground mb-2">West India</h3>
                <p className="text-muted-foreground">Portuguese influences, coconut, intense heat. Goan and Maharashtrian specialities.</p>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <DishCard name="Vindaloo" origin="Goa" spice={5} desc="Fiery Goan pork curry with vinegar tang." ingredients="Pork, Vinegar, Kashmiri Chilli, Garlic" pairing="Kingston Black vintage cider." />
                <DishCard name="Xacuti" origin="Goa" spice={3} desc="Complex curry with roasted spices and coconut." ingredients="Meat, Coconut, Poppy Seeds, Star Anise" pairing="Bottle-conditioned cider." />
                <DishCard name="Kolhapuri Chicken" origin="Maharashtra" spice={4} desc="Fiery red curry from Kolhapur." ingredients="Chicken, Kolhapuri Masala, Onions" pairing="Bittersharp and bittersweet blend." />
                <DishCard name="Pav Bhaji" origin="Maharashtra" spice={2} desc="Mumbai street food vegetable mash." ingredients="Mixed Vegetables, Pav Bhaji Masala, Butter" pairing="Session-strength cider at 4-5%." />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Spice Guide */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-secondary rounded-2xl p-8 md:p-12">
            <h3 className="text-xl font-bold text-white mb-6">Understanding Spice Levels</h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-4">
              <div className="bg-white/10 rounded-lg p-4">
                <SpiceIndicator level={1} />
                <p className="text-white font-medium mt-2">Mild</p>
                <p className="text-white/60 text-xs mt-1">Gentle warmth</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <SpiceIndicator level={2} />
                <p className="text-white font-medium mt-2">Medium</p>
                <p className="text-white/60 text-xs mt-1">Noticeable spice</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <SpiceIndicator level={3} />
                <p className="text-white font-medium mt-2">Hot</p>
                <p className="text-white/60 text-xs mt-1">Significant heat</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <SpiceIndicator level={4} />
                <p className="text-white font-medium mt-2">Very Hot</p>
                <p className="text-white/60 text-xs mt-1">Approach with caution</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <SpiceIndicator level={5} />
                <p className="text-white font-medium mt-2">Extreme</p>
                <p className="text-white/60 text-xs mt-1">Not for faint-hearted</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CurryGuide;
