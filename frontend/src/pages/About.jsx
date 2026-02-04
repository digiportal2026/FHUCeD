import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Users, MapPin, Calendar, Award } from 'lucide-react';

const About = () => {
  const founders = [
    {
      name: 'Gerald "Gerry" Whitmore',
      role: 'Founding Chairman',
      bio: 'A retired solicitor from Winchester with a passion for heritage apple varieties. Gerry\'s late father ran a small cider operation in the Meon Valley, instilling a lifelong love of farmhouse cider. His first taste of curry — a lamb bhuna in Southampton, 1973 — created a parallel obsession.',
      fact: 'Has visited over 200 curry houses across the UK',
    },
    {
      name: 'Priya Sharma-Collins',
      role: 'Vice Chair & Curry Correspondent',
      bio: 'Born in Leeds to Gujarati parents, Priya grew up with her grandmother\'s cooking before marrying a Hampshire farmer. Her unique position bridging both food cultures makes her the Union\'s undisputed authority on pairing theory.',
      fact: 'Can identify 47 regional curry styles blindfolded',
    },
    {
      name: 'Robert "Bob" Tanner',
      role: 'Orchard Liaison',
      bio: 'A third-generation cider maker from Bishop\'s Waltham. Bob\'s family has produced cider since 1892, though he claims the quality improved significantly once he started drinking it with proper curries.',
      fact: 'His orchard contains 23 heritage apple varieties',
    },
    {
      name: 'Margaret Chen',
      role: 'Secretary & Events Coordinator',
      bio: 'Former food writer for the Hampshire Chronicle, Margaret brings organisational rigour and an adventurous palate. She joined after writing a sceptical article about FHUCeD\'s claims, only to be converted by a Kingston Black / vindaloo pairing.',
      fact: 'Authored "The Hampshire Curry Map" guide',
    },
  ];

  const milestones = [
    {
      year: '2019',
      title: 'The Crown Inn Revelation',
      description: 'Three friends discover the magic of cider and curry pairing over a long Sunday lunch in Wickham. The Five Hides Union of Cider Drinkers is born.',
    },
    {
      year: '2020',
      title: 'First Official Tasting',
      description: 'Despite pandemic restrictions, FHUCeD holds its first formal tasting event — outdoors, socially distanced, with curries in takeaway containers.',
    },
    {
      year: '2021',
      title: 'The Pairing Principles',
      description: 'After two years of systematic research (drinking), the Union codifies its four pairing principles. Membership reaches 50.',
    },
    {
      year: '2022',
      title: 'Hampshire Curry Trail',
      description: 'FHUCeD partners with local curry houses to create the Hampshire Curry Trail, pairing each restaurant with a recommended local cider.',
    },
    {
      year: '2023',
      title: 'BBC Radio Solent Feature',
      description: 'The Union gains media attention with a feature on local radio. Membership doubles within three months.',
    },
    {
      year: '2024',
      title: 'First Annual Festival',
      description: 'The inaugural FHUCeD Festival brings together cider makers and curry houses in Wickham Square. 400 attendees, 12 ciders, 8 curries.',
    },
    {
      year: '2025',
      title: 'UK-Wide Recognition',
      description: 'Membership passes 200 as the Union gains recognition beyond Hampshire. Regional chapters forming in Somerset, Devon, and the West Midlands.',
    },
  ];

  return (
    <div data-testid="about-page" className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 md:py-28 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-4 border-primary/50 text-primary">
              Our Story
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              About FHUCeD
            </h1>
            <p className="text-lg text-secondary-foreground/80">
              The improbable tale of how four friends, one pub, and a particularly good 
              vindaloo gave birth to Britain's most deliciously unconventional appreciation society.
            </p>
          </div>
        </div>
      </section>

      {/* Origin Story */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">
                The Hampshire Connection
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  It was a grey Sunday in November 2019. The Crown Inn, Wickham — a 
                  14th-century coaching inn that had seen centuries of travellers, locals, 
                  and the occasional questionable decision made over too many pints.
                </p>
                <p>
                  Gerald Whitmore, Priya Sharma-Collins, and Robert Tanner had gathered 
                  for what they thought would be a simple Sunday lunch. Bob had brought 
                  bottles from his latest pressing — a particularly successful Kingston Black. 
                  The pub, being modern in outlook, had partnered with a local curry house 
                  for Sunday specials.
                </p>
                <p>
                  "I ordered the lamb rogan josh," Gerry recalls. "Bob insisted I try it 
                  with his cider rather than the usual lager. That first sip, that first 
                  bite — it was like discovering a door you'd walked past a thousand times 
                  but never opened."
                </p>
                <p>
                  Three hours later, having worked through most of Bob's bottles and a 
                  significant portion of the menu, the Five Hides Union of Cider Drinkers 
                  was founded. The name — a reference to an ancient Hampshire land measurement, 
                  and also rather amusing when abbreviated — was Priya's suggestion.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1656759399138-e125641cc42d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxNzV8MHwxfHNlYXJjaHwxfHxmcmllbmRzJTIwdG9hc3RpbmclMjBjaWRlciUyMHB1YnxlbnwwfHx8fDE3NzAyMDk5NDZ8MA&ixlib=rb-4.1.0&q=85"
                alt="Friends in a pub"
                className="rounded-lg shadow-warm-lg"
              />
              <div className="absolute -bottom-4 -right-4 bg-card p-4 rounded-lg shadow-warm border border-border">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-bold text-foreground text-sm">The Crown Inn</p>
                    <p className="text-xs text-muted-foreground">Where it all began</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <Users className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-3xl font-bold text-foreground">234</p>
              <p className="text-sm text-muted-foreground">Active Members</p>
            </div>
            <div className="text-center">
              <Calendar className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-3xl font-bold text-foreground">6</p>
              <p className="text-sm text-muted-foreground">Years Running</p>
            </div>
            <div className="text-center">
              <Award className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-3xl font-bold text-foreground">47</p>
              <p className="text-sm text-muted-foreground">Tasting Events</p>
            </div>
            <div className="text-center">
              <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-3xl font-bold text-foreground">5</p>
              <p className="text-sm text-muted-foreground">Regional Chapters</p>
            </div>
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              The Founding Members
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Four individuals united by a love of proper cider, good curry, and the 
              willingness to spend many hours in the name of "research".
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {founders.map((founder, index) => (
              <Card 
                key={founder.name}
                data-testid={`founder-${index}`}
                className="bg-card hover:shadow-warm transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl font-bold text-primary">
                        {founder.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{founder.name}</h3>
                      <Badge variant="secondary" className="mt-1 mb-3">{founder.role}</Badge>
                      <p className="text-sm text-muted-foreground mb-3">{founder.bio}</p>
                      <p className="text-xs text-primary italic">Fun fact: {founder.fact}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Our Journey
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From a chance discovery to a UK-wide appreciation society — 
              the FHUCeD story in milestones.
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div 
                  key={milestone.year}
                  data-testid={`milestone-${milestone.year}`}
                  className={`relative flex items-start gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary md:-translate-x-1/2 mt-2" />

                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${
                    index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'
                  }`}>
                    <Badge className="mb-2">{milestone.year}</Badge>
                    <h3 className="text-lg font-bold text-foreground mb-2">{milestone.title}</h3>
                    <p className="text-sm text-muted-foreground">{milestone.description}</p>
                  </div>

                  {/* Spacer */}
                  <div className="hidden md:block md:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-12 md:py-16 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
            Our Mission
          </h2>
          <p className="text-secondary-foreground/80 text-lg mb-8">
            To celebrate, preserve, and promote the traditional cider-making heritage of 
            Britain while exploring its remarkable affinity with the rich culinary traditions 
            of the Indian subcontinent. We believe that the best cultural exchanges happen 
            not in lecture halls but around tables, with good food, good drink, and good company.
          </p>
          <div className="inline-block bg-white/10 rounded-lg px-6 py-4">
            <p className="text-white font-serif italic text-xl">
              "In cider and curry, we trust"
            </p>
            <p className="text-secondary-foreground/60 text-sm mt-2">
              — The FHUCeD Motto
            </p>
          </div>
        </div>
      </section>

      {/* Somerset Connection */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-accent/30 rounded-2xl p-8 md:p-12">
            <h3 className="text-xl font-bold text-foreground mb-4">
              The Somerset Appreciation
            </h3>
            <div className="grid md:grid-cols-2 gap-6 text-muted-foreground">
              <p>
                While FHUCeD was founded in Hampshire, we hold a deep appreciation for 
                Somerset — the spiritual home of English cider. Many of the apple varieties 
                we champion were discovered in Somerset orchards, and the county's 
                cider-making traditions inform much of our approach.
              </p>
              <p>
                Several founding members regularly make pilgrimages to Somerset farms, 
                attending Wassails, visiting the National Cider Collection, and — most 
                importantly — bringing back bottles for comparison tastings. Hampshire 
                may be home, but Somerset is heritage.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
