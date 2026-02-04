import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';

const AppleVarieties = () => {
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
              <img src="https://images.unsplash.com/photo-1761558679575-68d10673ecdd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MTJ8MHwxfHNlYXJjaHwxfHxydXN0aWMlMjBjaWRlciUyMGFwcGxlcyUyMG9yY2hhcmR8ZW58MHx8fHwxNzcwMjA5OTMyfDA&ixlib=rb-4.1.0&q=85" alt="Cider apples" className="rounded-lg shadow-warm-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Bittersweet */}
      <section data-testid="category-bittersweet" className="py-12 md:py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Bittersweet Varieties</h2>
            <p className="text-muted-foreground">High tannin, low acid. The backbone of traditional West Country cider.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AppleCard name="Dabinett" origin="Somerset, 1890s" tannin={75} acidity={25} sweetness={60} chars="Full-bodied, Fruity, Low acid" pairing="Excellent with creamy kormas and butter chicken" desc="The workhorse of Somerset cider. Discovered by William Dabinett in Middle Lambrook." />
            <AppleCard name="Yarlington Mill" origin="Somerset, 1898" tannin={55} acidity={20} sweetness={70} chars="Mild, Soft, Sweet" pairing="Pairs beautifully with mild Kashmiri dishes" desc="Found growing beside a watermill in Yarlington. Produces mild, soft cider." />
            <AppleCard name="Tremlett's Bitter" origin="Devon, 1800s" tannin={85} acidity={30} sweetness={40} chars="Astringent, Deep colour, Complex" pairing="Stands up well to robust lamb rogan josh" desc="A classic Devon variety with deeply coloured cider and assertive tannins." />
          </div>
        </div>
      </section>

      {/* Bittersharp */}
      <section data-testid="category-bittersharp" className="py-12 md:py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Bittersharp Varieties</h2>
            <p className="text-muted-foreground">High tannin, high acid. Complex, vintage-quality varieties.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AppleCard name="Kingston Black" origin="Somerset, pre-1820" tannin={70} acidity={65} sweetness={35} chars="Balanced, Complex, Vintage quality" pairing="The ultimate vindaloo companion — tannins meet chilli heat" desc="The king of cider apples. Capable of producing single-variety vintage cider." />
            <AppleCard name="Stoke Red" origin="Somerset, 1920s" tannin={60} acidity={55} sweetness={40} chars="Reliable, Good colour, Balanced" pairing="Versatile — works with creamy and tomato-based curries" desc="Named after Stoke St Mary near Taunton, a favourite for quality blends." />
          </div>
        </div>
      </section>

      {/* Sharp */}
      <section data-testid="category-sharp" className="py-12 md:py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Sharp Varieties</h2>
            <p className="text-muted-foreground">Low tannin, high acid. Essential for freshness and lift.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AppleCard name="Brown's Apple" origin="Devon, 1800s" tannin={15} acidity={85} sweetness={30} chars="Crisp, Fresh, High acid" pairing="Cuts through rich, oily dishes like saag paneer" desc="A true sharp variety with bracing acidity. Essential for adding freshness." />
            <AppleCard name="Frederick" origin="Unknown, 1800s" tannin={20} acidity={75} sweetness={45} chars="Fruity, Bright, Refreshing" pairing="Lovely with lighter prawn and fish curries" desc="A sharp apple with pronounced fruity character. Adds brightness to blends." />
          </div>
        </div>
      </section>

      {/* Sweet */}
      <section data-testid="category-sweet" className="py-12 md:py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Sweet Varieties</h2>
            <p className="text-muted-foreground">Low tannin, low acid. Adds body and natural sweetness.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AppleCard name="Sweet Coppin" origin="Devon/Somerset, 1800s" tannin={10} acidity={15} sweetness={90} chars="Sweet, Mild, Body" pairing="Tempers extremely hot dishes like phaal" desc="A true sweet variety with barely perceptible tannin and acid." />
            <AppleCard name="Court Royal" origin="Devon, 1800s" tannin={15} acidity={20} sweetness={85} chars="Gentle, Approachable, Mellow" pairing="Excellent introduction for curry novices" desc="A gentle sweet apple that produces soft, approachable cider." />
          </div>
        </div>
      </section>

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

const AppleCard = ({ name, origin, tannin, acidity, sweetness, chars, pairing, desc }) => (
  <Card data-testid={`apple-${name.toLowerCase().replace(/['\s]/g, '-')}`} className="bg-card hover:shadow-warm-lg transition-all">
    <CardHeader className="pb-2">
      <CardTitle className="text-xl">{name}</CardTitle>
      <p className="text-sm text-muted-foreground">{origin}</p>
    </CardHeader>
    <CardContent>
      <p className="text-sm text-muted-foreground mb-4">{desc}</p>
      <div className="space-y-3 mb-4">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-muted-foreground">Tannin</span>
            <span className="font-mono text-foreground">{tannin}%</span>
          </div>
          <Progress value={tannin} className="h-2" />
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-muted-foreground">Acidity</span>
            <span className="font-mono text-foreground">{acidity}%</span>
          </div>
          <Progress value={acidity} className="h-2" />
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-muted-foreground">Sweetness</span>
            <span className="font-mono text-foreground">{sweetness}%</span>
          </div>
          <Progress value={sweetness} className="h-2" />
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        {chars.split(', ').map((c) => (
          <Badge key={c} variant="secondary" className="text-xs">{c}</Badge>
        ))}
      </div>
      <div className="bg-accent/50 rounded-md p-3">
        <p className="text-xs text-accent-foreground">
          <span className="font-semibold">Curry Pairing:</span> {pairing}
        </p>
      </div>
    </CardContent>
  </Card>
);

export default AppleVarieties;
