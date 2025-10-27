import { Header } from "@/components/header";
import { AnalyticsDashboard } from "@/components/analytics-dashboard";

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-slate-900 to-purple-900">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-4">
              Analytics Dashboard
            </h1>
            <p className="text-lg text-gray-300">
              Performance metrics and insights from your AI collaborations
            </p>
          </div>
          
          <AnalyticsDashboard />
        </div>
      </main>
    </div>
  );
}
