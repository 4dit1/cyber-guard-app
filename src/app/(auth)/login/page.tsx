"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Fingerprint, Scan, ShieldCheck, Lock } from "lucide-react";
import { NeonButton } from "@/components/ui/NeonButton";

export default function LoginPage() {
    const router = useRouter();
    const [authStep, setAuthStep] = useState<"idle" | "scanning" | "success">("idle");

    const handleLogin = () => {
        setAuthStep("scanning");
        // Simulate biometric scan
        setTimeout(() => {
            setAuthStep("success");
            setTimeout(() => {
                router.push("/home");
            }, 1000);
        }, 2000);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />

            <div className="relative z-10 w-full max-w-md p-8">
                <div className="text-center mb-10">
                    <ShieldCheck className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse" />
                    <h1 className="text-3xl font-orbitron font-bold text-white tracking-widest">
                        CYBER<span className="text-primary">GUARD</span>
                    </h1>
                    <p className="text-muted-foreground mt-2 text-sm uppercase tracking-widest">
                        Authorized Access Only
                    </p>
                </div>

                <div className="relative">
                    <AnimatePresence mode="wait">
                        {authStep === "idle" && (
                            <motion.div
                                key="idle"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl space-y-6"
                            >
                                <div className="space-y-4">
                                    <div className="relative group">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                        <input
                                            type="email"
                                            placeholder="Enter Secure ID"
                                            className="w-full bg-white/5 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-all font-mono"
                                        />
                                    </div>
                                    <div className="relative group">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                                        <input
                                            type="password"
                                            placeholder="Passkey"
                                            className="w-full bg-white/5 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-all font-mono"
                                        />
                                    </div>
                                </div>

                                <div className="relative">
                                    <div className="absolute inset-0 flex items-center">
                                        <span className="w-full border-t border-white/10" />
                                    </div>
                                    <div className="relative flex justify-center text-xs uppercase">
                                        <span className="bg-background px-2 text-muted-foreground">or authenticate via</span>
                                    </div>
                                </div>

                                <NeonButton
                                    onClick={handleLogin}
                                    className="w-full h-12 text-lg shadow-[0_0_20px_rgba(0,243,255,0.2)]"
                                >
                                    <Fingerprint className="w-6 h-6 mr-2" />
                                    Biometric Login
                                </NeonButton>
                            </motion.div>
                        )}

                        {authStep === "scanning" && (
                            <motion.div
                                key="scanning"
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 1.1, opacity: 0 }}
                                className="flex flex-col items-center justify-center py-10"
                            >
                                <div className="relative w-32 h-32 flex items-center justify-center">
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 3, ease: "linear", repeat: Infinity }}
                                        className="absolute inset-0 border-t-2 border-primary rounded-full shadow-[0_0_30px_rgba(0,243,255,0.5)]"
                                    />
                                    <motion.div
                                        animate={{ rotate: -360 }}
                                        transition={{ duration: 5, ease: "linear", repeat: Infinity }}
                                        className="absolute inset-4 border-b-2 border-secondary rounded-full"
                                    />
                                    <Scan className="w-12 h-12 text-primary animate-pulse" />
                                </div>
                                <p className="mt-8 font-orbitron text-primary animate-pulse tracking-widest">
                                    VERIFYING IDENTITY...
                                </p>
                            </motion.div>
                        )}

                        {authStep === "success" && (
                            <motion.div
                                key="success"
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="text-center"
                            >
                                <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-green-500/50 shadow-[0_0_50px_rgba(0,255,157,0.3)]">
                                    <ShieldCheck className="w-12 h-12 text-green-400" />
                                </div>
                                <h2 className="text-2xl font-bold text-white mb-2">ACCESS GRANTED</h2>
                                <p className="text-green-400 font-mono text-sm">Redirecting to Secure Dashboard...</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
