"use client";

import { Star, Shield, Award, Calendar } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";

const consultants = [
    {
        id: 1,
        name: "Dr. Sarah Connor",
        role: "Penetration Tester",
        rating: 4.9,
        reviews: 124,
        specialty: "Network Security",
        rate: "$150/hr",
        status: "Available",
    },
    {
        id: 2,
        name: "James Bond",
        role: "Forensic Analyst",
        rating: 5.0,
        reviews: 89,
        specialty: "Data Recovery",
        rate: "$200/hr",
        status: "Busy",
    },
    {
        id: 3,
        name: "Elliot Alderson",
        role: "Security Architect",
        rating: 4.8,
        reviews: 210,
        specialty: "Cloud Infrastructure",
        rate: "$180/hr",
        status: "Available",
    },
];

export default function ConsultantsPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-orbitron font-bold text-white mb-2">Security Experts</h1>
                    <p className="text-muted-foreground text-sm">Book top-tier professionals for audits and defense strategies.</p>
                </div>
                <NeonButton variant="secondary">Become a Consultant</NeonButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {consultants.map((consultant) => (
                    <GlassCard key={consultant.id} hoverEffect className="flex flex-col relative group">
                        <div className="absolute top-4 right-4 text-xs font-mono px-2 py-1 rounded border border-white/10 bg-black/40">
                            {consultant.rate}
                        </div>

                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-blue-500/20 flex items-center justify-center border border-white/10">
                                <span className="font-orbitron font-bold text-xl">{consultant.name[0]}</span>
                            </div>
                            <div>
                                <h3 className="font-bold text-white">{consultant.name}</h3>
                                <p className="text-sm text-primary">{consultant.role}</p>
                            </div>
                        </div>

                        <div className="space-y-3 mb-6">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Award className="w-4 h-4 text-yellow-500" />
                                <span>{consultant.specialty}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                <span>{consultant.rating} ({consultant.reviews} reviews)</span>
                            </div>
                        </div>

                        <div className="mt-auto pt-4 border-t border-white/5 flex gap-3">
                            <NeonButton className="flex-1 text-xs" disabled={consultant.status === "Busy"}>
                                <Calendar className="w-3 h-3 mr-2" />
                                Book Now
                            </NeonButton>
                            <button className="px-3 py-2 rounded-lg border border-white/10 hover:bg-white/5 transition-colors">
                                <Shield className="w-4 h-4 text-muted-foreground" />
                            </button>
                        </div>

                        {consultant.status === "Available" && (
                            <span className="absolute bottom-4 right-20 flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                        )}
                    </GlassCard>
                ))}
            </div>
        </div>
    );
}
