"use client";

import { GraduationCap, PlayCircle, BookOpen, Award } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";

const courses = [
    {
        id: 1,
        title: "Cyber Hygiene 101",
        description: "Essential habits to stay safe online.",
        progress: 75,
        modules: 12,
        duration: "2h 15m",
        level: "Beginner",
    },
    {
        id: 2,
        title: "Phishing Detection Masterclass",
        description: "Learn to spot advanced social engineering attacks.",
        progress: 30,
        modules: 8,
        duration: "1h 45m",
        level: "Intermediate",
    },
    {
        id: 3,
        title: "Secure Remote Work",
        description: "Best practices for working from home securely.",
        progress: 0,
        modules: 5,
        duration: "1h 00m",
        level: "Beginner",
    },
];

export default function TrainingPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-orbitron font-bold text-white mb-2 flex items-center gap-2">
                    <GraduationCap className="w-6 h-6 text-primary" /> Training Center
                </h1>
                <p className="text-muted-foreground text-sm">Upskill yourself against modern threats.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                    <GlassCard key={course.id} hoverEffect className="flex flex-col">
                        <div className="h-32 bg-gradient-to-br from-primary/20 to-blue-600/20 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden group">
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                            <PlayCircle className="w-12 h-12 text-white opacity-80 group-hover:scale-110 transition-transform duration-300" />
                        </div>

                        <div className="mb-4">
                            <div className="flex justify-between items-start mb-2">
                                <span className="text-xs font-mono px-2 py-0.5 rounded bg-white/10 text-primary uppercase">{course.level}</span>
                                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <Award className="w-3 h-3" />
                                    <span>Cert. Available</span>
                                </div>
                            </div>
                            <h3 className="font-bold text-white text-lg leading-tight">{course.title}</h3>
                            <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{course.description}</p>
                        </div>

                        <div className="mt-auto space-y-4">
                            <div className="space-y-1">
                                <div className="flex justify-between text-xs text-muted-foreground">
                                    <span>Progress</span>
                                    <span>{course.progress}%</span>
                                </div>
                                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-primary to-blue-500"
                                        style={{ width: `${course.progress}%` }}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground border-t border-white/5 pt-3">
                                <div className="flex items-center gap-1">
                                    <BookOpen className="w-3 h-3" /> {course.modules} Modules
                                </div>
                                <div className="text-right">{course.duration}</div>
                            </div>

                            <NeonButton className="w-full text-xs">
                                {course.progress > 0 ? "Continue Learning" : "Start Course"}
                            </NeonButton>
                        </div>
                    </GlassCard>
                ))}
            </div>
        </div>
    );
}
