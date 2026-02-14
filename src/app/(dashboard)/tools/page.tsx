"use client";

import { useState } from "react";
import { Wrench, Lock, RefreshCw, Copy, Check, Shield } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { cn } from "@/lib/utils";

export default function ToolsPage() {
    const [password, setPassword] = useState("");
    const [copied, setCopied] = useState(false);

    const generatePassword = () => {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
        let newPass = "";
        for (let i = 0; i < 16; i++) {
            newPass += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        setPassword(newPass);
        setCopied(false);
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(password);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-orbitron font-bold text-white mb-2 flex items-center gap-2">
                    <Wrench className="w-6 h-6 text-primary" /> Security Tools
                </h1>
                <p className="text-muted-foreground text-sm">Utilities to harden your digital defense.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Password Generator Tool */}
                <GlassCard className="space-y-6">
                    <div className="flex items-center gap-3 border-b border-white/5 pb-4">
                        <div className="p-2 bg-primary/10 rounded-lg">
                            <Lock className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-bold text-white">Quantum Password Generator</h3>
                            <p className="text-xs text-muted-foreground">Create military-grade passwords.</p>
                        </div>
                    </div>

                    <div className="bg-black/40 p-4 rounded-lg flex items-center justify-between border border-white/10">
                        <code className="text-lg font-mono text-primary tracking-wider break-all">
                            {password || "CLICK GENERATE"}
                        </code>
                        <button
                            onClick={copyToClipboard}
                            className="p-2 hover:bg-white/10 rounded-md transition-colors text-muted-foreground hover:text-white"
                            disabled={!password}
                        >
                            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                        </button>
                    </div>

                    <div className="flex gap-3">
                        <NeonButton onClick={generatePassword} className="flex-1">
                            <RefreshCw className="w-4 h-4 mr-2" />
                            Generate New
                        </NeonButton>
                    </div>

                    <div className="text-xs text-muted-foreground flex items-center gap-2">
                        <Shield className="w-3 h-3 text-green-500" />
                        <span>Entropy: ~92 bits (Very Strong)</span>
                    </div>
                </GlassCard>

                {/* Other Tools Placeholders */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <GlassCard hoverEffect className="flex flex-col items-center justify-center text-center p-6 space-y-3 opacity-60 hover:opacity-100 transition-opacity">
                        <div className="p-3 bg-secondary/10 rounded-full mb-2">
                            <Shield className="w-6 h-6 text-secondary" />
                        </div>
                        <h3 className="font-semibold text-white">Phishing Simulator</h3>
                        <p className="text-xs text-muted-foreground">Test your email awareness.</p>
                        <NeonButton variant="secondary" className="w-full text-xs">Launch</NeonButton>
                    </GlassCard>

                    <GlassCard hoverEffect className="flex flex-col items-center justify-center text-center p-6 space-y-3 opacity-60 hover:opacity-100 transition-opacity">
                        <div className="p-3 bg-accent/10 rounded-full mb-2">
                            <Wrench className="w-6 h-6 text-accent" />
                        </div>
                        <h3 className="font-semibold text-white">Network Check</h3>
                        <p className="text-xs text-muted-foreground">Scan for open ports.</p>
                        <NeonButton variant="danger" className="w-full text-xs">Scan IP</NeonButton>
                    </GlassCard>
                </div>
            </div>
        </div>
    );
}
