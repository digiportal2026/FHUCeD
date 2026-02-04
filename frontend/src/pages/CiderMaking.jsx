import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { 
  TreeDeciduous, 
  Apple, 
  Droplets, 
  Timer, 
  Wine,
  Warehouse,
  GlassWater,
  CheckCircle
} from 'lucide-react';

const CiderMaking = () => {
  const steps = [
    {
      icon: TreeDeciduous,
      title: 'The Orchard',
      season: 'Year-round',
      description: 'Traditional cider orchards are managed quite differently from commercial dessert apple farms. Trees are often "standard" — full-sized trees that can live for a century or more. Many Somerset orchards still use ancient varieties grafted onto vigorous rootstocks, allowing sheep to graze beneath.',
      details: [
        'Standard trees spaced 9-12 metres apart',
        'Minimal pruning compared to dessert orchards',
        'Grass orchards traditionally grazed by livestock',
        'Veteran trees can produce for 100+ years',
      ],
    },
    {
      icon: Apple,
      title: 'Harvesting',
      season: 'September - November',
      description: 'Cider apples are harvested much later than dessert varieties, often into November. Traditional harvesting involves shaking trees and gathering windfalls — apples that have naturally ripened and dropped. The best ciders come from fully ripe fruit.',
      details: [
        'Fruit left to ripen fully on the tree',
        'Windfalls gathered and sorted',
        'Traditional "panking" poles shake higher branches',
        'Apples often tumped (stored) for mellowing',
      ],
    },
    {
      icon: Warehouse,
      title: 'Tumping & Scratting',
      season: 'October - December',
      description: 'After harvest, apples are often "tumped" — stored in heaps for 1-3 weeks to soften and concentrate sugars. They\'re then "scratted" or milled into a pulp called pomace. Traditional scratters used horse-power; today most use electric mills.',
      details: [
        'Tumping mellows harsh tannins',
        'Scratting breaks fruit into pulp',
        'Modern mills can process tonnes per hour',
        'Pomace should be coarse, not fine',
      ],
    },
    {
      icon: Droplets,
      title: 'Pressing',
      season: 'October - January',
      description: 'The pomace is built up in layers (cheeses) wrapped in cloths on the press bed. A traditional rack-and-cloth press can take hours to extract all the juice. The fresh juice, called "must", is cloudy, sweet, and intensely apple-flavoured.',
      details: [
        'Traditional presses use layers called "cheeses"',
        'Pressing can take 4-8 hours for full extraction',
        'Must has specific gravity of 1.045-1.065',
        'Multiple pressings extract different juice qualities',
      ],
    },
    {
      icon: Timer,
      title: 'Fermentation',
      season: 'November - Spring',
      description: 'The must is transferred to fermenting vessels — traditionally oak barrels, though food-grade plastic IBCs are now common. Wild yeasts naturally present on the apple skins begin fermentation. Temperatures drop through winter, producing a slow, cold fermentation prized for complexity.',
      details: [
        'Wild fermentation using natural yeasts',
        'Cold fermentation through winter months',
        'Primary fermentation takes 2-6 weeks',
        'Malolactic fermentation may follow',
      ],
    },
    {
      icon: Wine,
      title: 'Racking',
      season: 'Spring',
      description: 'As fermentation slows, dead yeast and solids settle to form "lees". The clear cider is carefully racked (siphoned) off into clean vessels, leaving the lees behind. This may be repeated several times to achieve clarity.',
      details: [
        'First racking typically in January-February',
        'Clear cider separated from lees',
        'Multiple rackings improve clarity',
        'Some lees contact adds complexity',
      ],
    },
    {
      icon: GlassWater,
      title: 'Maturation',
      season: 'Spring - Autumn',
      description: 'Traditional farmhouse cider is matured through the summer months, developing character and smoothing rough edges. Oak barrels impart subtle vanilla and tannin notes. The cider is typically ready to drink by late summer — just in time for harvest season.',
      details: [
        'Maturation in oak adds complexity',
        'Cider "rounds out" over summer',
        'Ready for drinking by August',
        'Can age for years if kept properly',
      ],
    },
    {
      icon: CheckCircle,
      title: 'Finishing',
      season: 'Year-round',
      description: 'Final preparation depends on intended style. Cider may be left bone-dry, or back-sweetened with fresh juice. Still cider goes directly to bag-in-box or bottle. For sparkling cider, a small amount of sugar is added before bottling to create natural carbonation.',
      details: [
        'Dry, medium, or sweet finishing',
        'Natural conditioning for sparkle',
        'Minimal filtration preserves character',
        'Best served at cellar temperature (10-12°C)',
      ],
    },
  ];

  return (
    <div data-testid="cider-making-page" className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 md:py-28 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary">
              The Craft
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Cider Making
            </h1>
            <p className="text-lg text-secondary-foreground/80">
              From orchard to glass, traditional cider making follows a centuries-old process. 
              Here we document the craft as practised by the farmhouse cider makers of 
              Somerset, Devon, and Hampshire.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                An Ancient Tradition
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Cider has been made in Britain since at least Roman times, though it was 
                  the Norman Conquest that brought the sophisticated techniques of Normandy 
                  to English orchards. By the 17th century, West Country cider rivalled wine 
                  as the drink of the gentry.
                </p>
                <p>
                  Traditional farmhouse cider making has changed remarkably little over the 
                  centuries. While industrial producers have adopted stainless steel, 
                  pasteurisation, and force-carbonation, the finest craft ciders still rely 
                  on wild fermentation, oak maturation, and patience.
                </p>
                <p>
                  At FHUCeD, we believe these traditional methods produce ciders of 
                  unparalleled complexity — ciders that stand up to, and enhance, the bold 
                  flavours of Indian cuisine.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1731506884356-f95fd0eac7b0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODh8MHwxfHNlYXJjaHwyfHx0cmFkaXRpb25hbCUyMGNpZGVyJTIwYmFycmVscyUyMGNlbGxhcnxlbnwwfHx8fDE3NzAyMDk5NDN8MA&ixlib=rb-4.1.0&q=85"
                alt="Traditional cider barrels"
                className="rounded-lg shadow-warm-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              The Process
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Eight essential steps from apple to glass, following the traditional 
              calendar of the West Country cider maker.
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />

            <div className="space-y-8">
              {steps.map((step, index) => (
                <div 
                  key={step.title}
                  data-testid={`step-${index + 1}`}
                  className={`relative grid md:grid-cols-2 gap-8 ${
                    index % 2 === 0 ? '' : 'md:direction-rtl'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="hidden md:flex absolute left-1/2 top-8 -translate-x-1/2 w-10 h-10 rounded-full bg-primary items-center justify-center text-primary-foreground font-bold z-10">
                    {index + 1}
                  </div>

                  {/* Content Card */}
                  <Card 
                    className={`bg-card hover:shadow-warm transition-shadow ${
                      index % 2 === 0 ? 'md:mr-8' : 'md:ml-8 md:col-start-2'
                    }`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="flex-shrink-0 p-3 rounded-lg bg-primary/10">
                          <step.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
                          <Badge variant="secondary" className="mt-1">{step.season}</Badge>
                        </div>
                      </div>
                      
                      <p className="text-muted-foreground mb-4">
                        {step.description}
                      </p>

                      <ul className="space-y-2">
                        {step.details.map((detail, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="text-primary mt-1">•</span>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  {/* Spacer for alternating layout */}
                  <div className={index % 2 === 0 ? 'md:col-start-2' : 'md:col-start-1'} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-12 md:py-16 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <blockquote className="text-xl sm:text-2xl font-serif italic text-white mb-6">
            "Good cider takes a year to make. Great cider takes a lifetime to learn. 
            The apples teach you patience; the curry teaches you to appreciate what 
            you've waited for."
          </blockquote>
          <cite className="text-secondary-foreground/80">
            — Reg Bartholomew, Master Cider Maker, Bishop's Waltham
          </cite>
        </div>
      </section>

      {/* Equipment Note */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-accent/30 rounded-2xl p-8 md:p-12">
            <h3 className="text-xl font-bold text-foreground mb-4">
              A Note on Equipment
            </h3>
            <div className="grid md:grid-cols-2 gap-6 text-muted-foreground">
              <p>
                While we've described traditional methods, many excellent small-scale 
                ciders are made with modern equipment. Food-grade plastic fermenters, 
                small basket presses, and even modified garden shredders for scratting 
                produce perfectly good results.
              </p>
              <p>
                What matters most is the quality of the apples, the patience of the 
                maker, and respect for the process. Whether your press is a Victorian 
                screw press or a modern hydraulic model, good cider comes from good fruit 
                and careful attention.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CiderMaking;
