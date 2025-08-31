import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, BookOpen, GitCompare, Lightbulb, Users } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import Navigation from "@/components/Navigation";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-16 pb-20 overflow-hidden">
        <div 
          className="absolute inset-0 bg-gradient-hero"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundBlendMode: 'overlay'
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
              Future Path
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 animate-slide-up">
              Discover the Right Faculty for You and Choose Your Future with Confidence
            </p>
            <p className="text-lg mb-10 opacity-80 animate-slide-up">
              A comprehensive platform helping high school students choose the right university major based on their interests and abilities
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 shadow-glow">
                <Link to="/faculties">
                  Explore Faculties <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white/20">
                <Link to="/recommendations">
                  Get Recommendation <Lightbulb className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Future Path?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We provide everything you need to make an informed decision about your academic and professional future
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center shadow-card hover:shadow-glow transition-all duration-300 hover:-translate-y-2">
              <CardHeader>
                <BookOpen className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Comprehensive Information</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Complete details about each faculty including duration, admission requirements, and career opportunities
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center shadow-card hover:shadow-glow transition-all duration-300 hover:-translate-y-2">
              <CardHeader>
                <GitCompare className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Easy Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Compare two or more faculties to choose the best fit based on duration, cost, and difficulty
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center shadow-card hover:shadow-glow transition-all duration-300 hover:-translate-y-2">
              <CardHeader>
                <Lightbulb className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Smart Recommendations</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Intelligent system that suggests the best faculties based on your interests and personal skills
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center shadow-card hover:shadow-glow transition-all duration-300 hover:-translate-y-2">
              <CardHeader>
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Continuous Support</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Team of experts ready to help you with any questions about faculties and specializations
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Start Your Journey to the Future Today
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Don't let confusion control you, make the right decision with Future Path
          </p>
          <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 shadow-elegant">
            <Link to="/faculties">
              Get Started <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;