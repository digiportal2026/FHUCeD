import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Flame } from 'lucide-react';

const CurryGuide = () => {
  const [activeRegion, setActiveRegion] = useState('north');

  const regions = {
    north: {
      name: 'North India',
      description: 'Rich, creamy, and aromatic. Northern Indian cuisine is characterized by dairy-based sauces, tandoor cooking, and the liberal use of warming spices like cardamom, cinnamon, and clove.',
      dishes: [
        {
          name: 'Butter Chicken',
          origin: 'Delhi/Punjab',
          spiceLevel: 2,
          description: 'Tender chicken in a velvety tomato and butter sauce. Created in Delhi\'s Moti Mahal restaurant in the 1950s, it\'s become one of India\'s most famous exports.',
          keyIngredients: ['Tomato', 'Butter', 'Cream', 'Kasuri Methi', 'Garam Masala'],
          ciderPairing: 'A medium-sweet Dabinett-based cider. The sweetness complements the tomato, while gentle tannins cut through the butter.',
        },
        {
          name: 'Rogan Josh',
          origin: 'Kashmir',
          spiceLevel: 3,
          description: 'A Kashmiri classic of slow-braised lamb in a sauce coloured with Kashmiri chillies. Despite the red colour, it\'s aromatic rather than fiery.',
          keyIngredients: ['Lamb', 'Kashmiri Chilli', 'Yoghurt', 'Fennel', 'Ginger'],
          ciderPairing: 'Kingston Black single variety. The acidity lifts the rich lamb, while tannins echo the gentle spice.',
        },
        {
          name: 'Dal Makhani',
          origin: 'Punjab',
          spiceLevel: 1,
          description: 'Black lentils and kidney beans simmered overnight with butter and cream. A vegetarian staple that\'s comfort food at its finest.',
          keyIngredients: ['Urad Dal', 'Rajma', 'Butter', 'Cream', 'Tomato'],
          ciderPairing: 'Yarlington Mill based cider — its soft sweetness mirrors the creamy, comforting nature of the dal.',
        },
        {
          name: 'Palak Paneer',
          origin: 'North India',
          spiceLevel: 2,
          description: 'Cubes of fresh cheese in a vibrant spinach sauce. The iron-rich greens are tempered with cream and warming spices.',
          keyIngredients: ['Spinach', 'Paneer', 'Cream', 'Cumin', 'Green Chilli'],
          ciderPairing: 'A sharp cider with good acidity to cut through the richness and complement the mineral notes of spinach.',
        },
      ],
    },
    south: {
      name: 'South India',
      description: 'Coconut, curry leaves, and coastal influences. Southern cuisines are lighter, tangier, and often feature seafood. Rice replaces wheat as the staple carbohydrate.',
      dishes: [
        {
          name: 'Kerala Fish Curry',
          origin: 'Kerala',
          spiceLevel: 3,
          description: 'Fresh fish simmered in a tangy coconut and tamarind sauce. The curry leaves and mustard seeds provide distinctive aromatic notes.',
          keyIngredients: ['Fish', 'Coconut Milk', 'Tamarind', 'Curry Leaves', 'Mustard Seeds'],
          ciderPairing: 'Brown\'s Apple blend — the high acidity mirrors the tamarind and complements the delicate fish.',
        },
        {
          name: 'Chettinad Chicken',
          origin: 'Tamil Nadu',
          spiceLevel: 4,
          description: 'A fiery speciality from the Chettinad region, featuring freshly ground spices including star anise, kalpasi (stone flower), and marathi mokku.',
          keyIngredients: ['Chicken', 'Black Pepper', 'Star Anise', 'Kalpasi', 'Coconut'],
          ciderPairing: 'A robust bittersharp blend. You need tannin structure to stand up to this level of spice.',
        },
        {
          name: 'Sambar',
          origin: 'South India',
          spiceLevel: 2,
          description: 'The quintessential South Indian dish — a tangy lentil stew with vegetables and a distinctive spice blend including fenugreek and asafoetida.',
          keyIngredients: ['Toor Dal', 'Tamarind', 'Sambar Powder', 'Drumstick', 'Asafoetida'],
          ciderPairing: 'A dry, tannic farmhouse cider. The earthiness of the cider complements the lentils beautifully.',
        },
        {
          name: 'Hyderabadi Biryani',
          origin: 'Telangana',
          spiceLevel: 3,
          description: 'Layers of fragrant basmati rice and spiced meat, slow-cooked with saffron and fried onions. A dish of Mughal heritage.',
          keyIngredients: ['Basmati Rice', 'Meat', 'Saffron', 'Fried Onions', 'Mint'],
          ciderPairing: 'A complex aged cider with oak notes — the sophistication matches the regal dish.',
        },
      ],
    },
    east: {
      name: 'East India',
      description: 'Subtle, sweet, and mustard-laden. Eastern cuisine, particularly Bengali, is known for its use of mustard oil, panch phoron (five-spice blend), and delicate fish preparations.',
      dishes: [
        {
          name: 'Shorshe Ilish',
          origin: 'Bengal',
          spiceLevel: 2,
          description: 'Hilsa fish in a pungent mustard sauce — the national dish of Bangladesh and a Bengali obsession. The mustard is ground fresh and tempered with green chillies.',
          keyIngredients: ['Hilsa Fish', 'Mustard Paste', 'Green Chilli', 'Turmeric', 'Mustard Oil'],
          ciderPairing: 'A crisp, acidic cider cuts through the oil and complements the mustard\'s heat.',
        },
        {
          name: 'Kosha Mangsho',
          origin: 'Bengal',
          spiceLevel: 3,
          description: 'Slow-cooked mutton with caramelised onions and a dark, intensely spiced gravy. A Bengali celebration dish.',
          keyIngredients: ['Mutton', 'Onions', 'Ginger', 'Cumin', 'Bay Leaf'],
          ciderPairing: 'Tremlett\'s Bitter based cider — assertive tannins match the robust meat.',
        },
        {
          name: 'Chingri Malai Curry',
          origin: 'Bengal',
          spiceLevel: 1,
          description: 'Prawns in a delicate coconut milk sauce, perfumed with cardamom and bay leaf. Bengali comfort food at its most elegant.',
          keyIngredients: ['Prawns', 'Coconut Milk', 'Cardamom', 'Bay Leaf', 'Turmeric'],
          ciderPairing: 'A medium-sweet cider with gentle tannins — elegance meeting elegance.',
        },
        {
          name: 'Luchi with Aloor Dom',
          origin: 'Bengal',
          spiceLevel: 2,
          description: 'Puffy deep-fried bread served with spiced baby potatoes. A classic Bengali breakfast or celebration dish.',
          keyIngredients: ['Flour', 'Potatoes', 'Cumin', 'Bay Leaf', 'Ghee'],
          ciderPairing: 'Sweet Coppin blend — the sweetness complements the carbohydrates and cuts through the ghee.',
        },
      ],
    },
    west: {
      name: 'West India',
      description: 'Portuguese influences, coconut, and intense heat. Goan and Maharashtrian cuisines feature some of India\'s most distinctive dishes, from vindaloo to vada pav.',
      dishes: [
        {
          name: 'Vindaloo',
          origin: 'Goa',
          spiceLevel: 5,
          description: 'The infamous Goan pork curry, originally a Portuguese dish called "carne de vinha d\'alhos" transformed with Indian chillies. Tangy, hot, and deeply flavourful.',
          keyIngredients: ['Pork', 'Vinegar', 'Kashmiri Chilli', 'Garlic', 'Cumin'],
          ciderPairing: 'Kingston Black vintage cider. Only a cider with serious structure can handle serious heat.',
        },
        {
          name: 'Xacuti',
          origin: 'Goa',
          spiceLevel: 3,
          description: 'A complex curry with a roasted spice and coconut base. Often made with chicken or lamb, it\'s less known than vindaloo but arguably more interesting.',
          keyIngredients: ['Meat', 'Coconut', 'Poppy Seeds', 'Coriander', 'Star Anise'],
          ciderPairing: 'A bottle-conditioned cider with complexity to match the dish\'s depth.',
        },
        {
          name: 'Kolhapuri Chicken',
          origin: 'Maharashtra',
          spiceLevel: 4,
          description: 'A fiery red curry from Kolhapur, using the local Kolhapuri masala. Not for the faint-hearted, but magnificently flavoured.',
          keyIngredients: ['Chicken', 'Kolhapuri Masala', 'Onions', 'Coconut', 'Dried Chilli'],
          ciderPairing: 'A blend of bittersharp and bittersweet varieties — you need both tannin and acid for this one.',
        },
        {
          name: 'Pav Bhaji',
          origin: 'Maharashtra',
          spiceLevel: 2,
          description: 'Mumbai street food — a spiced vegetable mash served with buttered, toasted bread rolls. Created to feed mill workers quickly.',
          keyIngredients: ['Mixed Vegetables', 'Pav Bhaji Masala', 'Butter', 'Bread Rolls', 'Onion'],
          ciderPairing: 'A session-strength cider at 4-5% — this is street food, after all.',
        },
      ],
    },
  };

  const SpiceIndicator = ({ level }) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <Flame
            key={i}
            className={`w-4 h-4 ${
              i <= level ? 'text-red-500 fill-red-500' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div data-testid="curry-guide-page" className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 md:py-28 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary">
              Regional Guide
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Indian Curry Guide
            </h1>
            <p className="text-lg text-secondary-foreground/80">
              India's culinary landscape is as diverse as its geography. From the creamy 
              curries of Punjab to the fiery coastal dishes of Goa, each region offers 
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
              <img
                src="https://images.unsplash.com/photo-1742197003471-fa7772f502cf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjdXJyeSUyMGRpc2hlcyUyMHJ1c3RpYyUyMHRhYmxlfGVufDB8fHx8MTc3MDIwOTkzOHww&ixlib=rb-4.1.0&q=85"
                alt="Indian curry dishes"
                className="rounded-lg shadow-warm-lg"
              />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                A Subcontinent of Flavours
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  The term "curry" is a British colonial simplification of an extraordinarily 
                  complex culinary tradition. What we call "curry" encompasses thousands of 
                  distinct dishes, each reflecting local ingredients, historical influences, 
                  and regional preferences.
                </p>
                <p>
                  At FHUCeD, we've found that understanding regional differences is key to 
                  successful cider pairing. A creamy Punjabi dish calls for a different cider 
                  than a tangy Kerala fish curry or a fiery Goan vindaloo.
                </p>
                <p>
                  Explore the four corners of India through our regional guide, complete with 
                  cider pairing recommendations refined through years of delicious research.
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
            <TabsList 
              data-testid="region-tabs" 
              className="grid w-full grid-cols-2 md:grid-cols-4 mb-8 bg-muted h-auto"
            >
              {Object.entries(regions).map(([key, region]) => (
                <TabsTrigger
                  key={key}
                  value={key}
                  data-testid={`tab-${key}`}
                  className="py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                >
                  {region.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {Object.entries(regions).map(([key, region]) => (
              <TabsContent key={key} value={key} data-testid={`content-${key}`}>
                {/* Region Description */}
                <div className="mb-8 p-6 bg-card rounded-lg border border-border">
                  <h3 className="text-xl font-bold text-foreground mb-2">{region.name}</h3>
                  <p className="text-muted-foreground">{region.description}</p>
                </div>

                {/* Dishes Grid */}
                <div className="grid md:grid-cols-2 gap-6">
                  {region.dishes.map((dish) => (
                    <Card 
                      key={dish.name}
                      data-testid={`dish-${dish.name.toLowerCase().replace(/\s/g, '-')}`}
                      className="bg-card hover:shadow-warm-lg transition-all duration-300"
                    >
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-xl">{dish.name}</CardTitle>
                            <p className="text-sm text-muted-foreground">{dish.origin}</p>
                          </div>
                          <SpiceIndicator level={dish.spiceLevel} />
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">
                          {dish.description}
                        </p>

                        {/* Key Ingredients */}
                        <div className="mb-4">
                          <p className="text-xs font-medium text-foreground mb-2">Key Ingredients</p>
                          <div className="flex flex-wrap gap-2">
                            {dish.keyIngredients.map((ingredient) => (
                              <Badge 
                                key={ingredient} 
                                variant="secondary" 
                                className="text-xs"
                              >
                                {ingredient}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Cider Pairing */}
                        <div className="bg-primary/5 rounded-md p-3 border border-primary/20">
                          <p className="text-xs text-foreground">
                            <span className="font-semibold text-primary">FHUCeD Pairing:</span>
                            <br />
                            <span className="text-muted-foreground">{dish.ciderPairing}</span>
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Spice Guide */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-secondary rounded-2xl p-8 md:p-12">
            <h3 className="text-xl font-bold text-white mb-6">Understanding Spice Levels</h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-4">
              {[
                { level: 1, label: 'Mild', desc: 'Gentle warmth, suitable for beginners' },
                { level: 2, label: 'Medium', desc: 'Noticeable spice, comfortable for most' },
                { level: 3, label: 'Hot', desc: 'Significant heat, for spice enthusiasts' },
                { level: 4, label: 'Very Hot', desc: 'Intense heat, approach with caution' },
                { level: 5, label: 'Extreme', desc: 'Not for the faint-hearted' },
              ].map((item) => (
                <div key={item.level} className="bg-white/10 rounded-lg p-4">
                  <SpiceIndicator level={item.level} />
                  <p className="text-white font-medium mt-2">{item.label}</p>
                  <p className="text-white/60 text-xs mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CurryGuide;
