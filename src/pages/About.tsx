import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Target, Users, Lightbulb, Heart, Mail, ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <div className="container mx-auto px-4 pt-24 pb-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            About Future Path
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            An innovative educational platform designed to help high school graduates make informed decisions about their academic and professional future
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary">
                <Target className="h-6 w-6" />
                Our Vision
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed">
                To be the leading platform in helping students make the right choice for their university major, 
                contributing to building an aware and distinguished generation that has sufficient knowledge to make 
                crucial decisions that affect their future.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary">
                <Lightbulb className="h-6 w-6" />
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed">
                To provide comprehensive and accurate information about all university majors, offer advanced 
                comparison tools, and deliver an intelligent recommendation system that helps students discover 
                their interests and abilities to choose the most suitable path for them.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        {/* Why We Built This */}
        <Card className="shadow-card mb-16">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Heart className="h-6 w-6" />
              Why We Built This Platform?
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              We believe that choosing a university major is one of the most important decisions in a student's life, 
              directly affecting their professional future and personal happiness. We noticed that many students make 
              this decision without sufficient knowledge about available majors or based on inaccurate information.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              That's where the idea of "Future Path" came from - a platform that gathers all the information a student 
              needs in one place, while providing interactive tools to help them understand themselves better and make 
              an informed and appropriate decision.
            </p>
          </CardContent>
        </Card>

        {/* Our Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center shadow-card hover:shadow-glow transition-all duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Accuracy & Clarity</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  We are committed to providing accurate and up-to-date information about all majors, 
                  presented in a clear and easy-to-understand manner
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center shadow-card hover:shadow-glow transition-all duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Understanding & Support</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  We understand the challenges students face during this important stage, 
                  and we strive to provide the necessary support and guidance
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center shadow-card hover:shadow-glow transition-all duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Innovation & Development</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  We use the latest technologies and interactive methods to make the selection process 
                  easier, more enjoyable, and more effective
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Team Info */}
        <Card className="shadow-card mb-16">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Users className="h-6 w-6" />
              Who Are We?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The Future Path team consists of a group of educators and specialists in academic counseling, 
              along with information technology experts who believe in the importance of proper guidance for students.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We work with passion and dedication to develop tools and content that help students better understand 
              their options and make informed decisions that positively impact their future.
            </p>
          </CardContent>
        </Card>

        {/* Contact CTA */}
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">
            Have a suggestion or feedback?
          </h2>
          <p className="text-muted-foreground mb-8">
            We value your opinions and suggestions to improve the platform and serve students better
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link to="/contact">
                <Mail className="ml-2 h-5 w-5" />
                Contact Us
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/faculties">
                <ArrowRight className="ml-2 h-5 w-5" />
                Explore Faculties
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;