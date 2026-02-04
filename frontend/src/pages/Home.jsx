import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Apple, ChefHat, Sparkles, Users, ArrowRight } from 'lucide-react';

const Home = () => {
  const highlights = [
    {
      icon: Apple,
      title: 'Apple Varieties',
      description: 'Discover the classic Somerset and Hampshire cider apples that form the backbone of British craft cider.',
      link: '/apples',
      color: 'text-green-600',
    },
    {
      icon: ChefHat,
      title: 'Curry Guide',
      description: 'From the creamy kormas of the North to the fiery vindaloos of Goa, explore India\'s regional curries.',
      link: '/curries',
      color: 'text-red-500',
    },
    {
      icon: Sparkles,
      title: 'Perfect Pairings',
      description: 'The art and science of matching tannic ciders with aromatic spices. Trust us, it works.',
      link: '/pairings',
      color: 'text-amber-500',
    },
  ];

  const stats = [
    { value: '47', label: 'Apple Varieties Catalogued' },
    { value: '86', label: 'Curry Recipes Documented' },
    { value: '234', label: 'Union Members' },
    { value: '6', label: 'Years Running' },
  ];

  return (
    <div data-testid="home-page">
      {/* Hero Section */}
      <section 
        data-testid="hero-section"
        className="relative min-h-[80vh] flex items-center justify-center overflow-hidden"
      >
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1656759399138-e125641cc42d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxNzV8MHwxfHNlYXJjaHwxfHxmcmllbmRzJTIwdG9hc3RpbmclMjBjaWRlciUyMHB1YnxlbnwwfHx8fDE3NzAyMDk5NDZ8MA&ixlib=rb-4.1.0&q=85')`,
          }}
        />
        {/* Warm Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/70 via-secondary/50 to-background" />
        
        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <Apple className="w-4 h-4 text-primary" />
            <span className="text-sm text-white/90">Est. 2019 • Hampshire, UK</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Where Somerset Apples<br />
            <span className="text-primary">Meet Indian Spice</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            The Five Hides Union of Cider Drinkers celebrates the improbable yet delightful 
            marriage of traditional British cider and the rich tapestry of Indian cuisine.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild 
              size="lg" 
              data-testid="explore-pairings-btn"
              className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Link to="/pairings">
                Explore Pairings
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button 
              asChild 
              variant="outline" 
              size="lg"
              data-testid="our-story-btn"
              className="rounded-full border-white/30 text-white hover:bg-white/10"
            >
              <Link to="/about">Our Story</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section data-testid="stats-section" className="py-12 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl sm:text-4xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section data-testid="intro-section" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-medium text-primary uppercase tracking-wider">Founded in Hampshire</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-6">
                Rooted in Tradition, Spiced with Adventure
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  It began, as many great British institutions do, in a pub. The Crown Inn, Wickham, 
                  2019. A group of cider enthusiasts found themselves debating whether a particularly 
                  tannic Kingston Black would pair better with a lamb rogan josh or a chicken tikka masala.
                </p>
                <p>
                  Three hours, four ciders, and two curries later, the Five Hides Union of Cider 
                  Drinkers was born. The name honours the ancient Five Hides, a measurement of land 
                  that once defined parishes in Hampshire — and also sounds rather amusing when 
                  abbreviated.
                </p>
                <p>
                  Today, FHUCeD brings together cider makers, curry lovers, and curious gourmands 
                  from across the United Kingdom, united by a singular belief: that the tannins, 
                  acids, and subtle bitterness of proper farmhouse cider create the perfect foil 
                  for the complex spices of the subcontinent.
                </p>
              </div>
              <div className="flex items-center gap-4 mt-8">
                <Button asChild data-testid="learn-more-btn" className="rounded-full">
                  <Link to="/about">Learn More About Us</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1701596061179-9c54d9a9eaa5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODh8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGNpZGVyJTIwYmFycmVscyUyMGNlbGxhcnxlbnwwfHx8fDE3NzAyMDk5NDN8MA&ixlib=rb-4.1.0&q=85"
                alt="Traditional cider cellar"
                className="rounded-lg shadow-warm-lg"
              />
              <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-lg shadow-warm border border-border">
                <div className="flex items-center gap-3">
                  <Users className="w-8 h-8 text-primary" />
                  <div>
                    <p className="font-bold text-foreground">234 Members</p>
                    <p className="text-xs text-muted-foreground">And growing</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Grid */}
      <section data-testid="highlights-section" className="py-16 md:py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Discover Our World
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From orchard to table, from Kingston Black to Keralan fish curry — 
              explore the twin passions that unite our peculiar society.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((item, index) => (
              <Card 
                key={index}
                data-testid={`highlight-card-${index}`}
                className="group bg-card border-border hover:shadow-warm-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-8">
                  <div className={`inline-flex p-3 rounded-lg bg-muted mb-4 ${item.color}`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground mb-6">{item.description}</p>
                  <Link 
                    to={item.link}
                    className="inline-flex items-center text-primary font-medium group-hover:gap-2 transition-all"
                  >
                    Explore <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section data-testid="quote-section" className="py-16 md:py-24 bg-secondary text-secondary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <blockquote className="text-2xl sm:text-3xl font-serif italic mb-6">
            "The tannins in a proper Somerset cider cut through a rich curry like a hot 
            knife through ghee. It's not fusion — it's simply sensible."
          </blockquote>
          <cite className="text-secondary-foreground/80">
            — Gerald "Gerry" Whitmore, FHUCeD Founding Member
          </cite>
        </div>
      </section>

      {/* CTA Section */}
      <section data-testid="cta-section" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary/10 to-accent rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Join the Union
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Whether you're a cider purist, a curry connoisseur, or simply curious about 
              unusual flavour combinations, there's a place for you at FHUCeD.
            </p>
            <Button 
              asChild 
              size="lg" 
              data-testid="get-in-touch-btn"
              className="rounded-full"
            >
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
