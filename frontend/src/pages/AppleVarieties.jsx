import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';

const AppleVarieties = () => {
  const appleCategories = {
    bittersweet: [
      {
        name: 'Dabinett',
        origin: 'Somerset, 1890s',
        description: 'The workhorse of Somerset cider. Discovered by William Dabinett in Middle Lambrook, this apple produces a rich, full-bodied cider with exceptional balance.',
        tannin: 75,
        acidity: 25,
        sweetness: 60,
        characteristics: ['Full-bodied', 'Fruity', 'Low acid'],
        pairingNote: 'Excellent with creamy kormas and butter chicken',
      },
      {
        name: 'Yarlington Mill',
        origin: 'Somerset, 1898',
        description: 'Found growing beside a watermill in Yarlington. Produces a mild, soft cider with gentle tannins and a distinctive sweetness that made it a favourite of Victorian cider makers.',
        tannin: 55,
        acidity: 20,
        sweetness: 70,
        characteristics: ['Mild', 'Soft', 'Sweet'],
        pairingNote: 'Pairs beautifully with mild Kashmiri dishes',
      },
      {
        name: 'Tremlett\'s Bitter',
        origin: 'Devon, 1800s',
        description: 'A classic Devon variety producing deeply coloured cider with assertive tannins. The astringency mellows with age, revealing complex fruit notes.',
        tannin: 85,
        acidity: 30,
        sweetness: 40,
        characteristics: ['Astringent', 'Deep colour', 'Complex'],
        pairingNote: 'Stands up well to robust lamb rogan josh',
      },
    ],
    bittersharp: [
      {
        name: 'Kingston Black',
        origin: 'Somerset, pre-1820',
        description: 'The king of cider apples. Capable of producing a single-variety vintage cider of exceptional quality. Its perfect balance of tannin and acid is legendary among cider makers.',
        tannin: 70,
        acidity: 65,
        sweetness: 35,
        characteristics: ['Balanced', 'Complex', 'Vintage quality'],
        pairingNote: 'The ultimate vindaloo companion — tannins meet chilli heat',
      },
      {
        name: 'Stoke Red',
        origin: 'Somerset, 1920s',
        description: 'A reliable bittersharp with good colour and a fine balance of tannin and acid. Named after Stoke St Mary near Taunton, it remains a favourite for quality blends.',
        tannin: 60,
        acidity: 55,
        sweetness: 40,
        characteristics: ['Reliable', 'Good colour', 'Balanced'],
        pairingNote: 'Versatile — works with both creamy and tomato-based curries',
      },
    ],
    sharp: [
      {
        name: 'Brown\'s Apple',
        origin: 'Devon, 1800s',
        description: 'A true sharp variety with bracing acidity and little tannin. Essential for adding freshness and lift to blends, preventing them from becoming too heavy.',
        tannin: 15,
        acidity: 85,
        sweetness: 30,
        characteristics: ['Crisp', 'Fresh', 'High acid'],
        pairingNote: 'Cuts through rich, oily dishes like saag paneer',
      },
      {
        name: 'Frederick',
        origin: 'Unknown, documented 1800s',
        description: 'A sharp apple with pronounced fruity character. Adds brightness and fruit-forward notes to blends, balancing heavier bittersweet varieties.',
        tannin: 20,
        acidity: 75,
        sweetness: 45,
        characteristics: ['Fruity', 'Bright', 'Refreshing'],
        pairingNote: 'Lovely with lighter prawn and fish curries',
      },
    ],
    sweet: [
      {
        name: 'Sweet Coppin',
        origin: 'Devon/Somerset, 1800s',
        description: 'A true sweet variety with barely perceptible tannin and acid. Used to add body and natural sweetness to blends, particularly valuable in dry years.',
        tannin: 10,
        acidity: 15,
        sweetness: 90,
        characteristics: ['Sweet', 'Mild', 'Body'],
        pairingNote: 'Tempers extremely hot dishes like phaal',
      },
      {
        name: 'Court Royal',
        origin: 'Devon, documented 1800s',
        description: 'A gentle sweet apple that produces soft, approachable cider. Popular in cider houses for those who prefer a mellower drink.',
        tannin: 15,
        acidity: 20,
        sweetness: 85,
        characteristics: ['Gentle', 'Approachable', 'Mellow'],
        pairingNote: 'Excellent introduction for curry novices',
      },
    ],
  };

  const categoryDescriptions = {
    bittersweet: 'High tannin, low acid. The backbone of traditional West Country cider.',
    bittersharp: 'High tannin, high acid. Complex, vintage-quality varieties.',
    sharp: 'Low tannin, high acid. Essential for freshness and lift.',
    sweet: 'Low tannin, low acid. Adds body and natural sweetness.',
  };

  return (
    <div data-testid="apple-varieties-page" className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 md:py-28 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary">
              Cider Apple Guide
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Apple Varieties
            </h1>
            <p className="text-lg text-secondary-foreground/80">
              The West Country's cider orchards are home to hundreds of apple varieties, 
              each contributing unique characteristics to the final cider. Here we document 
              the varieties that form the core of British cider making.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 md:py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                Understanding Cider Apples
              </h2>
              <p className="text-muted-foreground mb-4">
                Unlike dessert apples, cider apples are classified by their levels of tannin 
                and acid — the two components that give cider its structure and character. 
                A skilled cider maker blends varieties from different categories to achieve 
                balance and complexity.
              </p>
              <p className="text-muted-foreground">
                The varieties documented here are predominantly from Somerset, Devon, and 
                Hampshire — the heartlands of English cider production. Many date back 
                centuries, discovered as chance seedlings in farm orchards and perpetuated 
                for their exceptional cider-making qualities.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1761558679575-68d10673ecdd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MTJ8MHwxfHNlYXJjaHwxfHxydXN0aWMlMjBjaWRlciUyMGFwcGxlcyUyMG9yY2hhcmR8ZW58MHx8fHwxNzcwMjA5OTMyfDA&ixlib=rb-4.1.0&q=85"
                alt="Cider apples in orchard"
                className="rounded-lg shadow-warm-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Apple Categories */}
      {Object.entries(appleCategories).map(([category, apples]) => (
        <section 
          key={category} 
          data-testid={`category-${category}`}
          className="py-12 md:py-16 border-b border-border"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground capitalize mb-2">
                {category.replace(/([A-Z])/g, ' $1').trim()} Varieties
              </h2>
              <p className="text-muted-foreground">
                {categoryDescriptions[category]}
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {apples.map((apple, index) => (
                <Card 
                  key={apple.name}
                  data-testid={`apple-card-${apple.name.toLowerCase().replace(/\s/g, '-')}`}
                  className="bg-card hover:shadow-warm-lg transition-all duration-300 hover:-translate-y-1"
                >
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl">{apple.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{apple.origin}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      {apple.description}
                    </p>

                    {/* Tasting Profile */}
                    <div className="space-y-3 mb-4">
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-muted-foreground">Tannin</span>
                          <span className="font-mono text-foreground">{apple.tannin}%</span>
                        </div>
                        <Progress value={apple.tannin} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-muted-foreground">Acidity</span>
                          <span className="font-mono text-foreground">{apple.acidity}%</span>
                        </div>
                        <Progress value={apple.acidity} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-muted-foreground">Sweetness</span>
                          <span className="font-mono text-foreground">{apple.sweetness}%</span>
                        </div>
                        <Progress value={apple.sweetness} className="h-2" />
                      </div>
                    </div>

                    {/* Characteristics */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {apple.characteristics.map((char) => (
                        <Badge key={char} variant="secondary" className="text-xs">
                          {char}
                        </Badge>
                      ))}
                    </div>

                    {/* Pairing Note */}
                    <div className="bg-accent/50 rounded-md p-3">
                      <p className="text-xs text-accent-foreground">
                        <span className="font-semibold">Curry Pairing:</span> {apple.pairingNote}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Fun Fact */}
      <section className="py-12 md:py-16 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-xl font-bold text-white mb-4">Did You Know?</h3>
          <p className="text-secondary-foreground/80">
            The National Collection of Cider and Perry at the University of Reading 
            maintains over 300 varieties of cider apple. Many were once thought lost 
            until rediscovered in abandoned orchards across the West Country. The 
            FHUCeD actively supports orchard preservation efforts across Hampshire and Somerset.
          </p>
        </div>
      </section>
    </div>
  );
};

export default AppleVarieties;
