import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Clock, DollarSign, CheckCircle, TrendingUp, Brain, AlertCircle } from "lucide-react";
import { faculties } from "@/data/faculties";
import Navigation from "@/components/Navigation";

const FacultyDetail = () => {
  const { id } = useParams();
  const faculty = faculties.find(f => f.id === id);

  if (!faculty) {
    return (
      <div className="min-h-screen bg-gradient-subtle">
        <Navigation />
        <div className="container mx-auto px-4 pt-24 text-center">
          <h1 className="text-4xl font-bold mb-4">Faculty Not Found</h1>
          <p className="text-muted-foreground mb-8">We couldn't find the requested faculty</p>
          <Button asChild>
            <Link to="/faculties">Back to Faculties</Link>
          </Button>
        </div>
      </div>
    );
  }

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
        {/* Header Section */}
        <div className="text-center mb-12">
          <Button asChild variant="ghost" className="mb-4">
            <Link to="/faculties" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Faculties
            </Link>
          </Button>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            {faculty.name} Faculty
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {faculty.description}
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="text-center shadow-card">
            <CardHeader>
              <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
              <CardTitle className="text-lg">Study Duration</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-primary">{faculty.duration} +1 year foundation</p>
            </CardContent>
          </Card>

          <Card className="text-center shadow-card">
            <CardHeader>
              <AlertCircle className="h-8 w-8 text-primary mx-auto mb-2" />
              <CardTitle className="text-lg">Difficulty Level</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge className={`${getDifficultyColor(faculty.difficulty)} text-lg px-4 py-2`}>
                {faculty.difficulty}
              </Badge>
            </CardContent>
          </Card>

          <Card className="text-center shadow-card">
            <CardHeader>
              <DollarSign className="h-8 w-8 text-primary mx-auto mb-2" />
              <CardTitle className="text-lg">Cost Level</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge className={`${getCostColor(faculty.cost)} text-lg px-4 py-2`}>
                {faculty.cost}
              </Badge>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Admission Requirements */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-6 w-6 text-primary" />
                Admission Requirements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {faculty.admissionRequirements.map((requirement, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{requirement}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Skills Needed */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-6 w-6 text-primary" />
                Required Skills
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {faculty.skillsNeeded.map((skill, index) => (
                  <Badge key={index} variant="outline" className="px-3 py-1">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Career Opportunities */}
          <Card className="lg:col-span-2 shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-primary" />
                Career Opportunities
              </CardTitle>
              <CardDescription>
                Jobs you can work in after graduating from this faculty
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {faculty.careerOpportunities.map((career, index) => (
                  <div key={index} className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                    <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm">{career}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="text-center mt-12">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link to={`/compare?faculty1=${faculty.id}`}>
                Compare with Another Faculty
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/recommendations">
                Is This Faculty Right for Me?
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/contact">
                Ask an Expert
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyDetail;