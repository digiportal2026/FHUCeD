import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { TreeDeciduous, Apple, Droplets, Timer, Wine, Warehouse, GlassWater, CheckCircle } from 'lucide-react';

const CiderMaking = () => {
  return (
    <div data-testid="cider-making-page" className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 md:py-28 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary">The Craft</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">Cider Making</h1>
            <p className="text-lg text-secondary-foreground/80">
              From orchard to glass, traditional cider making follows a centuries-old process. 
              Here we document the craft as practised by farmhouse cider makers of the West Country.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">An Ancient Tradition</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Cider has been made in Britain since Roman times. By the 17th century, 
                  West Country cider rivalled wine as the drink of the gentry.
                </p>
                <p>
                  Traditional farmhouse cider making has changed remarkably little over centuries. 
                  While industrial producers use stainless steel and pasteurisation, the finest 
                  craft ciders rely on wild fermentation, oak maturation, and patience.
                </p>
              </div>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1731506884356-f95fd0eac7b0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODh8MHwxfHNlYXJjaHwyfHx0cmFkaXRpb25hbCUyMGNpZGVyJTIwYmFycmVscyUyMGNlbGxhcnxlbnwwfHx8fDE3NzAyMDk5NDN8MA&ixlib=rb-4.1.0&q=85" alt="Traditional cider barrels" className="rounded-lg shadow-warm-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">The Process</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Eight essential steps from apple to glass, following the traditional calendar of the West Country cider maker.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StepCard num={1} icon={TreeDeciduous} title="The Orchard" season="Year-round" desc="Traditional cider orchards are managed differently from commercial farms. Trees can live for a century." />
            <StepCard num={2} icon={Apple} title="Harvesting" season="Sept - Nov" desc="Cider apples are harvested later than dessert varieties. Traditional harvesting involves shaking trees and gathering windfalls." />
            <StepCard num={3} icon={Warehouse} title="Tumping & Scratting" season="Oct - Dec" desc="After harvest, apples are stored in heaps to soften, then milled into pulp called pomace." />
            <StepCard num={4} icon={Droplets} title="Pressing" season="Oct - Jan" desc="The pomace is built up in layers on the press bed. Fresh juice is cloudy, sweet, and intensely apple-flavoured." />
            <StepCard num={5} icon={Timer} title="Fermentation" season="Nov - Spring" desc="Wild yeasts on apple skins begin fermentation. Cold winter temperatures produce a slow fermentation prized for complexity." />
            <StepCard num={6} icon={Wine} title="Racking" season="Spring" desc="Clear cider is carefully siphoned off dead yeast and solids. This may be repeated for clarity." />
            <StepCard num={7} icon={GlassWater} title="Maturation" season="Spring - Autumn" desc="Traditional cider is matured through summer, developing character. Ready by late summer for harvest season." />
            <StepCard num={8} icon={CheckCircle} title="Finishing" season="Year-round" desc="Final preparation depends on style — dry, medium, or sweet. Best served at cellar temperature." />
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-12 md:py-16 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <blockquote className="text-xl sm:text-2xl font-serif italic text-white mb-6">
            "Good cider takes a year to make. Great cider takes a lifetime to learn. 
            The apples teach you patience; the curry teaches you to appreciate what you've waited for."
          </blockquote>
          <cite className="text-secondary-foreground/80">— Reg Bartholomew, Master Cider Maker, Bishop's Waltham</cite>
        </div>
      </section>

      {/* Equipment Note */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-accent/30 rounded-2xl p-8 md:p-12">
            <h3 className="text-xl font-bold text-foreground mb-4">A Note on Equipment</h3>
            <p className="text-muted-foreground">
              While we've described traditional methods, many excellent small-scale ciders 
              are made with modern equipment. What matters most is the quality of the apples, 
              the patience of the maker, and respect for the process.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

const StepCard = ({ num, icon: Icon, title, season, desc }) => (
  <Card data-testid={`step-${num}`} className="bg-card">
    <CardContent className="p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-primary/10">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
          {num}
        </div>
      </div>
      <h3 className="text-lg font-bold text-foreground mb-1">{title}</h3>
      <Badge variant="secondary" className="mb-3">{season}</Badge>
      <p className="text-sm text-muted-foreground">{desc}</p>
    </CardContent>
  </Card>
);

export default CiderMaking;
