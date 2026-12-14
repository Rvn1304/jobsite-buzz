import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Target, BookOpen, Award, TrendingUp, Clock, ChevronRight, Zap, Star, Printer, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface RoadmapResult {
  currentLevel: string;
  matchPercentage: number;
  summary: string;
  existingSkills: { name: string; level: string }[];
  skillGaps: {
    skill: string;
    importance: string;
    currentLevel: string;
    targetLevel: string;
    description: string;
  }[];
  roadmap: {
    phase: string;
    timeframe: string;
    title: string;
    goals: {
      goal: string;
      actions: string[];
      resources?: string[];
    }[];
  }[];
  certifications: {
    name: string;
    provider: string;
    priority: string;
    estimatedTime?: string;
  }[];
}

const levelColors: Record<string, string> = {
  none: "bg-muted text-muted-foreground",
  beginner: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  intermediate: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  advanced: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  expert: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
};

const importanceColors: Record<string, string> = {
  critical: "bg-destructive/10 text-destructive border-destructive/30",
  important: "bg-yellow-100 text-yellow-700 border-yellow-300 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-700",
  "nice-to-have": "bg-muted text-muted-foreground border-border",
};

const phaseConfig: Record<string, { icon: typeof Zap; color: string }> = {
  "short-term": { icon: Zap, color: "text-green-600" },
  "medium-term": { icon: TrendingUp, color: "text-blue-600" },
  "long-term": { icon: Star, color: "text-purple-600" },
};

export default function SkillGapRoadmap({ result }: { result: RoadmapResult }) {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Match Score */}
      <Card className="border-2 border-primary/20 overflow-hidden">
        <div className="absolute top-4 right-4 print:hidden">
            <Button variant="outline" size="sm" onClick={() => window.print()}>
                <Printer className="w-4 h-4 mr-2" />
                Export PDF
            </Button>
        </div>
        <CardContent className="pt-8 pb-6 text-center">
          <div className="text-6xl font-extrabold mb-2 text-primary animate-in fade-in zoom-in duration-500">
            {result.matchPercentage}%
          </div>
          <Badge variant="secondary" className="text-sm mb-2">
            {result.currentLevel} Level
          </Badge>
          <p className="text-muted-foreground max-w-xl mx-auto mt-3">{result.summary}</p>
        </CardContent>
      </Card>

      {/* Existing Skills */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Your Current Skills
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {result.existingSkills.map((s, i) => (
              <Badge key={i} className={levelColors[s.level] || levelColors.intermediate}>
                {s.name} • {s.level}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Skill Gaps */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Skill Gaps to Bridge
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {result.skillGaps.map((gap, i) => (
            <div key={i} className="p-4 rounded-xl bg-muted/30 border border-border/50">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-foreground">{gap.skill}</span>
                <Badge variant="outline" className={importanceColors[gap.importance]}>
                  {gap.importance}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{gap.description}</p>
              <div className="flex items-center gap-2 text-xs">
                <Badge className={levelColors[gap.currentLevel]}>{gap.currentLevel || "none"}</Badge>
                <ChevronRight className="w-3 h-3 text-muted-foreground" />
                <Badge className={levelColors[gap.targetLevel]}>{gap.targetLevel}</Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Roadmap Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            Your Personalized Roadmap
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="short-term">
            <TabsList className="grid grid-cols-3 w-full">
              <TabsTrigger value="short-term">Short-term</TabsTrigger>
              <TabsTrigger value="medium-term">Mid-term</TabsTrigger>
              <TabsTrigger value="long-term">Long-term</TabsTrigger>
            </TabsList>

            {result.roadmap.map((phase) => {
              const config = phaseConfig[phase.phase] || phaseConfig["short-term"];
              const Icon = config.icon;
              return (
                <TabsContent key={phase.phase} value={phase.phase} className="space-y-4 mt-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className={`w-5 h-5 ${config.color}`} />
                    <h3 className="font-semibold text-foreground">{phase.title}</h3>
                    <Badge variant="outline" className="ml-auto">
                      <Clock className="w-3 h-3 mr-1" />
                      {phase.timeframe}
                    </Badge>
                  </div>
                  {phase.goals.map((g, gi) => (
                    <div key={gi} className="p-4 rounded-lg bg-muted/30 border border-border/50">
                      <h4 className="font-medium text-foreground mb-2">{g.goal}</h4>
                      <ul className="space-y-1.5 mb-3">
                        {g.actions.map((a, ai) => (
                          <li key={ai} className="text-sm text-muted-foreground flex items-start gap-2">
                            <ChevronRight className="w-3 h-3 mt-1 shrink-0 text-primary" />
                            {a}
                          </li>
                        ))}
                      </ul>
                      {g.resources && g.resources.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {g.resources.map((r, ri) => (
                            <Badge key={ri} variant="secondary" className="text-xs">
                              {r}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </TabsContent>
              );
            })}
          </Tabs>
        </CardContent>
      </Card>

      {/* Certifications */}
      {result.certifications.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" />
              Recommended Certifications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-2">
              {result.certifications.map((cert, i) => (
                <div key={i} className="p-4 rounded-xl bg-muted/30 border border-border/50 flex items-start gap-3">
                  <Award className={`w-5 h-5 shrink-0 mt-0.5 ${
                    cert.priority === "high" ? "text-destructive" : cert.priority === "medium" ? "text-yellow-600" : "text-muted-foreground"
                  }`} />
                  <div>
                    <p className="font-medium text-foreground text-sm">{cert.name}</p>
                    <p className="text-xs text-muted-foreground">{cert.provider}</p>
                    {cert.estimatedTime && (
                      <p className="text-xs text-muted-foreground mt-1">
                        <Clock className="w-3 h-3 inline mr-1" />
                        {cert.estimatedTime}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
