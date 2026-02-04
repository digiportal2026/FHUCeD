import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Flame } from 'lucide-react';
import { curryRegions } from '../data/content';

const SpiceIndicator = ({ level }) => (
  <div className="flex items-center gap-1">
    {[1, 2, 3, 4, 5].map((i) => (
      <Flame key={i} className={`w-4 h-4 ${i <= level ? 'text-red-500 fill-red-500' : 'text-gray-300'}`} />
    ))}
  </div>
);

const CurryGuide = () => {
  const [activeRegion, setActiveRegion] = useState('north');
  const regions = Object.entries(curryRegions);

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
              <img
                src="https://images.unsplash.com/photo-1742197003471-fa7772f502cf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjdXJyeSUyMGRpc2hlcyUyMHJ1c3RpYyUyMHRhYmxlfGVufDB8fHx8MTc3MDIwOTkzOHww&ixlib=rb-4.1.0&q=85"
                alt="Indian curry dishes"
                className="rounded-lg shadow-warm-lg"
              />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">A Subcontinent of Flavours</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  The term "curry" is a British colonial simplification of an extraordinarily 
                  complex culinary tradition. What we call curry encompasses thousands of 
                  distinct dishes.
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
              {regions.map(([key, region]) => (
                <TabsTrigger key={key} value={key} data-testid={`tab-${key}`} className="py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  {region.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {regions.map(([key, region]) => (
              <TabsContent key={key} value={key} data-testid={`content-${key}`}>
                <div className="mb-8 p-6 bg-card rounded-lg border border-border">
                  <h3 className="text-xl font-bold text-foreground mb-2">{region.name}</h3>
                  <p className="text-muted-foreground">{region.desc}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {region.dishes.map((dish) => (
                    <Card key={dish.name} data-testid={`dish-${dish.name.toLowerCase().replace(/\s/g, '-')}`} className="bg-card hover:shadow-warm-lg transition-all">
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-xl">{dish.name}</CardTitle>
                            <p className="text-sm text-muted-foreground">{dish.origin}</p>
                          </div>
                          <SpiceIndicator level={dish.spice} />
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">{dish.desc}</p>
                        <div className="mb-4">
                          <p className="text-xs font-medium text-foreground mb-2">Key Ingredients</p>
                          <div className="flex flex-wrap gap-2">
                            {dish.ingredients.split(', ').map((ing) => (
                              <Badge key={ing} variant="secondary" className="text-xs">{ing}</Badge>
                            ))}
                          </div>
                        </div>
                        <div className="bg-primary/5 rounded-md p-3 border border-primary/20">
                          <p className="text-xs text-foreground">
                            <span className="font-semibold text-primary">FHUCeD Pairing:</span>
                            <span className="text-muted-foreground ml-1">{dish.pairing}</span>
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
                <p className="text-white/60 text-xs mt-1">Not for the faint-hearted</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CurryGuide;
