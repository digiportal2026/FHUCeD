import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { appleCategories } from '../data/content';

const AppleVarieties = () => {
  const categories = Object.entries(appleCategories);

  return (
    <div data-testid="apple-varieties-page" className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 md:py-28 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary">Cider Apple Guide</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">Apple Varieties</h1>
            <p className="text-lg text-secondary-foreground/80">
              The West Country's cider orchards are home to hundreds of apple varieties, 
              each contributing unique characteristics to the final cider.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 md:py-16 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">Understanding Cider Apples</h2>
              <p className="text-muted-foreground mb-4">
                Unlike dessert apples, cider apples are classified by their levels of tannin 
                and acid — the two components that give cider its structure and character.
              </p>
              <p className="text-muted-foreground">
                The varieties documented here are predominantly from Somerset, Devon, and 
                Hampshire — the heartlands of English cider production.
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
      {categories.map(([catKey, category]) => (
        <section key={catKey} data-testid={`category-${catKey}`} className="py-12 md:py-16 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground capitalize mb-2">
                {catKey.replace(/([A-Z])/g, ' $1').trim()} Varieties
              </h2>
              <p className="text-muted-foreground">{category.description}</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.apples.map((apple) => (
                <Card key={apple.name} data-testid={`apple-${apple.name.toLowerCase().replace(/['\s]/g, '-')}`} className="bg-card hover:shadow-warm-lg transition-all">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xl">{apple.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{apple.origin}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{apple.desc}</p>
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
                    <div className="flex flex-wrap gap-2 mb-4">
                      {apple.chars.split(', ').map((c) => (
                        <Badge key={c} variant="secondary" className="text-xs">{c}</Badge>
                      ))}
                    </div>
                    <div className="bg-accent/50 rounded-md p-3">
                      <p className="text-xs text-accent-foreground">
                        <span className="font-semibold">Curry Pairing:</span> {apple.pairing}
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
            maintains over 300 varieties of cider apple. FHUCeD actively supports 
            orchard preservation efforts across Hampshire and Somerset.
          </p>
        </div>
      </section>
    </div>
  );
};

export default AppleVarieties;
