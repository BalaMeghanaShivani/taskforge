import { Header } from "@/components/header";
import { TaskHistory } from "@/components/task-history";

export default function HistoryPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-slate-900 to-purple-900">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-4">
              Task History
            </h1>
            <p className="text-lg text-gray-300">
              View all your previous AI collaboration sessions
            </p>
          </div>
          
          <TaskHistory />
        </div>
      </main>
    </div>
  );
}
