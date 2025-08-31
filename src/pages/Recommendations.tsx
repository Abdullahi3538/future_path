import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, TrendingUp, CheckCircle, RefreshCw } from "lucide-react";
import { faculties, Faculty } from "@/data/faculties";
import Navigation from "@/components/Navigation";

const interests = [
  { id: 'Math', name: 'Mathematics', icon: '🔢' },
  { id: 'Biology', name: 'Biology', icon: '🧬' },
  { id: 'Chemistry', name: 'Chemistry', icon: '🧪' },
  { id: 'Physics', name: 'Physics', icon: '⚡' },
  { id: 'Programming', name: 'Programming', icon: '💻' },
  { id: 'Technology', name: 'Technology', icon: '🔧' },
  { id: 'Business', name: 'Business', icon: '💼' },
  { id: 'Leadership', name: 'Leadership', icon: '👥' },
  { id: 'Communication', name: 'Communication', icon: '🗣️' },
  { id: 'Helping People', name: 'Helping People', icon: '❤️' },
  { id: 'Reading', name: 'Reading', icon: '📚' },
  { id: 'Justice', name: 'Justice', icon: '⚖️' },
  { id: 'Teaching', name: 'Teaching', icon: '👨‍🏫' },
  { id: 'Building', name: 'Building & Design', icon: '🏗️' }
];

const Recommendations = () => {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [recommendations, setRecommendations] = useState<Faculty[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleInterestChange = (interestId: string, checked: boolean) => {
    if (checked) {
      setSelectedInterests([...selectedInterests, interestId]);
    } else {
      setSelectedInterests(selectedInterests.filter(id => id !== interestId));
    }
  };

  const generateRecommendations = () => {
    if (selectedInterests.length === 0) return;

    const scored = faculties.map(faculty => {
      const matchingInterests = faculty.interests.filter(interest => 
        selectedInterests.includes(interest)
      );
      const score = matchingInterests.length;
      return { ...faculty, score };
    });

    const recommended = scored
      .filter(faculty => faculty.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);

    setRecommendations(recommended);
    setShowResults(true);
  };

  const resetRecommendations = () => {
    setSelectedInterests([]);
    setRecommendations([]);
    setShowResults(false);
  };

  const getMatchPercentage = (faculty: Faculty) => {
    if (selectedInterests.length === 0) return 0;
    const matchingInterests = faculty.interests.filter(interest => 
      selectedInterests.includes(interest)
    );
    return Math.round((matchingInterests.length / selectedInterests.length) * 100);
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <div className="container mx-auto px-4 pt-24 pb-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Personal Recommendations
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tell us about your interests and we'll suggest the best faculties that match your personality and preferences
          </p>
        </div>

        {!showResults ? (
          <div className="max-w-4xl mx-auto">
            <Card className="shadow-card mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-6 w-6 text-primary" />
                  Choose Your Interests
                </CardTitle>
                <CardDescription>
                  Select the subjects and activities you love and are passionate about (you can select multiple options)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {interests.map((interest) => (
                    <div
                      key={interest.id}
                      className={`flex items-center space-x-2 p-4 rounded-lg border cursor-pointer transition-colors ${
                        selectedInterests.includes(interest.id)
                          ? 'border-primary bg-primary/5'
                          : 'border-muted hover:border-primary/50'
                      }`}
                      onClick={() => handleInterestChange(interest.id, !selectedInterests.includes(interest.id))}
                    >
                      <Checkbox
                        id={interest.id}
                        checked={selectedInterests.includes(interest.id)}
                        onCheckedChange={(checked) => handleInterestChange(interest.id, !!checked)}
                      />
                      <label
                        htmlFor={interest.id}
                        className="flex items-center gap-2 cursor-pointer flex-1"
                      >
                        <span className="text-lg">{interest.icon}</span>
                        <span className="font-medium">{interest.name}</span>
                      </label>
                    </div>
                  ))}
                </div>

                <div className="text-center mt-8">
                  <Button
                    onClick={generateRecommendations}
                    disabled={selectedInterests.length === 0}
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    Get Recommendations <TrendingUp className="ml-2 h-5 w-5" />
                  </Button>
                  {selectedInterests.length === 0 && (
                    <p className="text-sm text-muted-foreground mt-2">
                      Please select at least one interest
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-4">Your Personal Recommendations</h2>
              <p className="text-muted-foreground mb-6">
                Based on your selected interests, here are the best faculties suited for you
              </p>
              <Button onClick={resetRecommendations} variant="outline">
                <RefreshCw className="ml-2 h-4 w-4" />
                Try Different Interests
              </Button>
            </div>

            {recommendations.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">
                {recommendations.map((faculty) => {
                  const matchPercentage = getMatchPercentage(faculty);
                  return (
                    <Card key={faculty.id} className="shadow-card hover:shadow-glow transition-all duration-300">
                      <CardHeader>
                        <div className="flex items-center justify-between mb-2">
                          <CardTitle className="text-xl text-primary">{faculty.name}</CardTitle>
                          <Badge className="bg-green-100 text-green-800">
                            {matchPercentage}% Match
                          </Badge>
                        </div>
                        <CardDescription className="leading-relaxed">
                          {faculty.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <h4 className="font-medium mb-2 flex items-center gap-1">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            Matching Interests
                          </h4>
                          <div className="flex flex-wrap gap-1">
                            {faculty.interests
                              .filter(interest => selectedInterests.includes(interest))
                              .map((interest, index) => {
                                const interestObj = interests.find(i => i.id === interest);
                                return (
                                  <Badge key={index} variant="outline" className="border-green-500 text-green-700">
                                    {interestObj?.icon} {interestObj?.name}
                                  </Badge>
                                );
                              })
                            }
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>Duration: {faculty.duration} + 1 year foundation</span>	
                          <span>Difficulty: {faculty.difficulty}</span>
                        </div>

                        <Button asChild className="w-full">
                          <Link to={`/faculty/${faculty.id}`}>
                            Learn More About {faculty.name}
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-16">
                <Lightbulb className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-muted-foreground mb-2">
                  No Matching Recommendations
                </h3>
                <p className="text-muted-foreground mb-6">
                  Try selecting different interests to get better recommendations
                </p>
                <Button onClick={resetRecommendations}>
                  Try Again
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Recommendations;