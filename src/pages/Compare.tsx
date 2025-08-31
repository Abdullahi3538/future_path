import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Clock, DollarSign, AlertCircle, TrendingUp, CheckCircle, X } from "lucide-react";
import { faculties, Faculty } from "@/data/faculties";
import Navigation from "@/components/Navigation";

const Compare = () => {
  const [faculty1, setFaculty1] = useState<Faculty | null>(null);
  const [faculty2, setFaculty2] = useState<Faculty | null>(null);

  const handleFaculty1Change = (value: string) => {
    const selected = faculties.find(f => f.id === value);
    setFaculty1(selected || null);
  };

  const handleFaculty2Change = (value: string) => {
    const selected = faculties.find(f => f.id === value);
    setFaculty2(selected || null);
  };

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
            Compare Faculties
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Compare two faculties to choose the best fit based on duration, cost, and career opportunities
          </p>
        </div>

        {/* Faculty Selection */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Choose First Faculty</CardTitle>
            </CardHeader>
            <CardContent>
              <Select onValueChange={handleFaculty1Change}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a faculty to compare" />
                </SelectTrigger>
                <SelectContent>
                  {faculties.map((faculty) => (
                    <SelectItem key={faculty.id} value={faculty.id}>
                      {faculty.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Choose Second Faculty</CardTitle>
            </CardHeader>
            <CardContent>
              <Select onValueChange={handleFaculty2Change}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a faculty to compare" />
                </SelectTrigger>
                <SelectContent>
                  {faculties.map((faculty) => (
                    <SelectItem key={faculty.id} value={faculty.id}>
                      {faculty.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
        </div>

        {/* Comparison Results */}
        {faculty1 && faculty2 && (
          <div className="space-y-8">
            {/* Basic Info Comparison */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <h3 className="font-semibold text-muted-foreground mb-4">Feature</h3>
                    <div className="space-y-4">
                      <div className="p-3 bg-muted/50 rounded-lg">
                        <Clock className="h-5 w-5 mx-auto mb-1" />
                        <p className="text-sm font-medium">Study Duration</p>
                      </div>
                      <div className="p-3 bg-muted/50 rounded-lg">
                        <AlertCircle className="h-5 w-5 mx-auto mb-1" />
                        <p className="text-sm font-medium">Difficulty Level</p>
                      </div>
                      <div className="p-3 bg-muted/50 rounded-lg">
                        <DollarSign className="h-5 w-5 mx-auto mb-1" />
                        <p className="text-sm font-medium">Cost Level</p>
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <h3 className="font-semibold text-primary mb-4">{faculty1.name}</h3>
                    <div className="space-y-4">
                      <div className="p-3 bg-primary/5 rounded-lg">
                        <p className="text-lg font-bold text-primary">{faculty1.duration} + 1 year foundation</p>
                      </div>
                      <div className="p-3 bg-primary/5 rounded-lg">
                        <Badge className={getDifficultyColor(faculty1.difficulty)}>
                          {faculty1.difficulty}
                        </Badge>
                      </div>
                      <div className="p-3 bg-primary/5 rounded-lg">
                        <Badge className={getCostColor(faculty1.cost)}>
                          {faculty1.cost}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <h3 className="font-semibold text-secondary mb-4">{faculty2.name}</h3>
                    <div className="space-y-4">
                      <div className="p-3 bg-secondary/5 rounded-lg">
                        <p className="text-lg font-bold text-secondary">{faculty2.duration} + 1 year foundation</p>
                      </div>
                      <div className="p-3 bg-secondary/5 rounded-lg">
                        <Badge className={getDifficultyColor(faculty2.difficulty)}>
                          {faculty2.difficulty}
                        </Badge>
                      </div>
                      <div className="p-3 bg-secondary/5 rounded-lg">
                        <Badge className={getCostColor(faculty2.cost)}>
                          {faculty2.cost}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Career Opportunities Comparison */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Career Opportunities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-semibold text-primary mb-4 flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      {faculty1.name}
                    </h3>
                    <div className="space-y-2">
                      {faculty1.careerOpportunities.map((career, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-primary/5 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                          <span className="text-sm">{career}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary mb-4 flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      {faculty2.name}
                    </h3>
                    <div className="space-y-2">
                      {faculty2.careerOpportunities.map((career, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-secondary/5 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-secondary flex-shrink-0" />
                          <span className="text-sm">{career}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Skills Comparison */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Required Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-semibold text-primary mb-4">{faculty1.name}</h3>
                    <div className="flex flex-wrap gap-2">
                      {faculty1.skillsNeeded.map((skill, index) => (
                        <Badge key={index} variant="outline" className="border-primary text-primary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary mb-4">{faculty2.name}</h3>
                    <div className="flex flex-wrap gap-2">
                      {faculty2.skillsNeeded.map((skill, index) => (
                        <Badge key={index} variant="outline" className="border-secondary text-secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reset Button */}
            <div className="text-center">
              <Button 
                onClick={() => {setFaculty1(null); setFaculty2(null);}} 
                variant="outline" 
                size="lg"
              >
                <X className="ml-2 h-4 w-4" />
                Clear Comparison
              </Button>
            </div>
          </div>
        )}

        {/* Empty State */}
        {(!faculty1 || !faculty2) && (
          <div className="text-center py-16">
            <AlertCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-muted-foreground mb-2">
              Select two faculties to start comparing
            </h3>
            <p className="text-muted-foreground">
              A detailed comparison between the two faculties will appear here
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Compare;