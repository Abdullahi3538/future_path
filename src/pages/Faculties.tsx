import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, DollarSign, TrendingUp, ArrowRight } from "lucide-react";
import { faculties } from "@/data/faculties";
import Navigation from "@/components/Navigation";

const Faculties = () => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCostColor = (cost: string) => {
    switch (cost) {
      case 'Low': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'High': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <div className="container mx-auto px-4 pt-24 pb-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Faculties & Specializations
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover all available faculties and choose the specialization that suits your interests and career goals
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {faculties.map((faculty) => (
            <Card 
              key={faculty.id} 
              className="group hover:shadow-glow transition-all duration-300 hover:-translate-y-2 bg-gradient-card border-0"
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <CardTitle className="text-xl text-primary">{faculty.name}</CardTitle>
                  <Badge 
                    className={`${getDifficultyColor(faculty.difficulty)} border-0`}
                  >
                    {faculty.difficulty}
                  </Badge>
                </div>
                <CardDescription className="text-sm leading-relaxed">
                  {faculty.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{faculty.duration} + 1 year Fundation</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4" />
                    <Badge className={`${getCostColor(faculty.cost)} border-0 text-xs`}>
                      {faculty.cost}
                    </Badge>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2 flex items-center gap-1">
                    <TrendingUp className="h-4 w-4" />
                    Career Opportunities
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {faculty.careerOpportunities.slice(0, 3).map((career, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {career}
                      </Badge>
                    ))}
                    {faculty.careerOpportunities.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{faculty.careerOpportunities.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>

                <Button asChild className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Link to={`/faculty/${faculty.id}`}>
                    Learn More <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-6">
            Need help choosing?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link to="/recommendations">
                Get Personal Recommendation
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/compare">
                Compare Faculties
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faculties;