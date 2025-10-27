"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Bot, BarChart3, History } from "lucide-react";

export function Header() {
  return (
    <header className="border-b border-white/20 bg-white/5 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Bot className="w-8 h-8 text-purple-400" />
            <h1 className="text-2xl font-bold text-white">TaskForge</h1>
          </div>
          
          <nav className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="ghost" className="text-white hover:bg-white/10">
                Home
              </Button>
            </Link>
            <Link href="/history">
              <Button variant="ghost" className="text-white hover:bg-white/10">
                <History className="w-4 h-4 mr-2" />
                History
              </Button>
            </Link>
            <Link href="/analytics">
              <Button variant="ghost" className="text-white hover:bg-white/10">
                <BarChart3 className="w-4 h-4 mr-2" />
                Analytics
              </Button>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
