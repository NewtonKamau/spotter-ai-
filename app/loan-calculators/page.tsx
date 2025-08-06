import { Navigation } from "@/components/navigation"

export default function LoanCalculatorsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900">
      <Navigation />
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-white mb-4 animate-fade-in">Loan Calculators</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-teal-400 to-cyan-400 mx-auto rounded-full animate-pulse" />
        </div>
      </div>
    </div>
  )
}
