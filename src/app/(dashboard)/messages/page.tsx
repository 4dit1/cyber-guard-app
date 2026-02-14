"use client";

import { useState } from "react";
import { Send, Bot, User, Lock, MoreVertical } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { cn } from "@/lib/utils";

const contacts = [
    { id: 1, name: "CyberGuard AI", role: "Assistant", status: "Online", avatar: Bot },
    { id: 2, name: "Dr. Sarah Connor", role: "Consultant", status: "Offline", avatar: User },
    { id: 3, name: "Support Team", role: "Admin", status: "Online", avatar: User },
];

const initialMessages = [
    { id: 1, sender: "CyberGuard AI", text: "Hello Alex. I detected a new login from an unknown device. Was this you?", time: "10:30 AM" },
    { id: 2, sender: "Me", text: "No, it wasn't! What should I do?", time: "10:32 AM" },
    { id: 3, sender: "CyberGuard AI", text: "I have temporarily locked your account access from that region. Please reset your password immediately using the Tools section.", time: "10:32 AM" },
];

export default function MessagesPage() {
    const [activeContact, setActiveContact] = useState(contacts[0]);
    const [messageInput, setMessageInput] = useState("");
    const [messages, setMessages] = useState(initialMessages);

    const sendMessage = () => {
        if (!messageInput.trim()) return;
        const newMsg = {
            id: messages.length + 1,
            sender: "Me",
            text: messageInput,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages([...messages, newMsg]);
        setMessageInput("");

        // Mimic AI response
        if (activeContact.role === "Assistant") {
            setTimeout(() => {
                setMessages(prev => [...prev, {
                    id: prev.length + 1,
                    sender: "CyberGuard AI",
                    text: "I am processing your request. Please hold while I run a secure diagnostic.",
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                }]);
            }, 1000);
        }
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex gap-6">
            {/* Contact List */}
            <GlassCard className="w-80 flex flex-col p-0 overflow-hidden">
                <div className="p-4 border-b border-white/5">
                    <h2 className="font-orbitron font-semibold text-white">Secure Comm</h2>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                        <Lock className="w-3 h-3 text-green-500" /> End-to-End Encrypted
                    </p>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {contacts.map((contact) => (
                        <button
                            key={contact.id}
                            onClick={() => setActiveContact(contact)}
                            className={cn(
                                "w-full flex items-center gap-3 p-4 hover:bg-white/5 transition-colors text-left",
                                activeContact.id === contact.id && "bg-primary/5 border-l-2 border-primary"
                            )}
                        >
                            <div className={cn(
                                "w-10 h-10 rounded-full flex items-center justify-center border border-white/10",
                                contact.role === "Assistant" ? "bg-primary/20 text-primary" : "bg-white/5 text-muted-foreground"
                            )}>
                                <contact.avatar className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-white text-sm">{contact.name}</h4>
                                <p className="text-xs text-muted-foreground">{contact.role}</p>
                            </div>
                            {contact.status === "Online" && (
                                <span className="ml-auto w-2 h-2 rounded-full bg-green-500" />
                            )}
                        </button>
                    ))}
                </div>
            </GlassCard>

            {/* Chat Area */}
            <GlassCard className="flex-1 flex flex-col p-0 overflow-hidden relative">
                {/* Header */}
                <div className="p-4 border-b border-white/5 flex justify-between items-center bg-black/20">
                    <div className="flex items-center gap-3">
                        <div className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center border border-white/10",
                            activeContact.role === "Assistant" ? "bg-primary/20 text-primary" : "bg-white/5 text-muted-foreground"
                        )}>
                            <activeContact.avatar className="w-4 h-4" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-white text-sm">{activeContact.name}</h3>
                            <p className="text-xs text-muted-foreground">{activeContact.status}</p>
                        </div>
                    </div>
                    <button className="text-muted-foreground hover:text-white"><MoreVertical className="w-5 h-5" /></button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    <div className="text-center text-xs text-muted-foreground my-4">
                        Today
                    </div>
                    {messages.map((msg) => {
                        const isMe = msg.sender === "Me";
                        return (
                            <div key={msg.id} className={cn("flex", isMe ? "justify-end" : "justify-start")}>
                                <div className={cn(
                                    "max-w-[70%] p-3 rounded-lg text-sm",
                                    isMe ? "bg-primary/20 text-white rounded-tr-none border border-primary/20" : "bg-white/5 text-muted-foreground rounded-tl-none border border-white/10"
                                )}>
                                    <p>{msg.text}</p>
                                    <p className="text-[10px] opacity-50 mt-1 text-right">{msg.time}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Input */}
                <div className="p-4 bg-black/20 border-t border-white/5 flex gap-3">
                    <input
                        type="text"
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                        placeholder="Type a secure message..."
                        className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-primary/50"
                    />
                    <NeonButton onClick={sendMessage} className="aspect-square p-0 w-10 flex items-center justify-center">
                        <Send className="w-4 h-4" />
                    </NeonButton>
                </div>
            </GlassCard>
        </div>
    );
}
