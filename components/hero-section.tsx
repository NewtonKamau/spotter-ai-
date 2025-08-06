import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Play } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 h-2 w-2 rounded-full bg-teal-400 animate-pulse"></div>
        <div className="absolute top-40 right-20 h-3 w-3 rounded-full bg-red-500 animate-pulse delay-1000"></div>
        <div className="absolute bottom-40 left-20 h-2 w-2 rounded-full bg-teal-400 animate-pulse delay-2000"></div>
        <div className="absolute top-60 right-40 h-2 w-2 rounded-full bg-red-500 animate-pulse delay-500"></div>
        <div className="absolute bottom-20 right-10 h-2 w-2 rounded-full bg-teal-400 animate-pulse delay-1500"></div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
            Trucking{" "}
            <span className="bg-gradient-to-r from-teal-400 to-cyan-300 bg-clip-text text-transparent">Automation</span>
            <br />
            that works for you.
          </h1>

          <p className="text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Streamline your trucking operations with AI-powered automation. From recruiting to safety compliance, we
            help you focus on what matters most - growing your business.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button
              size="lg"
              className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-4 text-lg font-semibold transition-all duration-200 hover:scale-105"
              asChild
            >
              <Link href="/get-started">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-slate-600 text-slate-300 hover:text-white hover:bg-slate-800/50 px-8 py-4 text-lg font-semibold transition-all duration-200 bg-transparent"
              asChild
            >
              <Link href="/demo">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Link>
            </Button>
          </div>

          {/* Dashboard Preview */}
          <div className="relative max-w-5xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-700/50">
              <div className="bg-slate-800/50 p-6 backdrop-blur-sm">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Recruiting Engine */}
                  <div className="bg-slate-900/80 rounded-xl p-6 border border-slate-700/50">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-medium text-slate-300">RECRUITING ENGINE</h3>
                      <div className="flex items-center space-x-1">
                        <div className="h-2 w-2 rounded-full bg-red-500"></div>
                        <div className="h-2 w-2 rounded-full bg-teal-400"></div>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-white mb-2">Spotter CRM</div>
                    <div className="text-sm text-slate-400">engagement visibility</div>
                    <div className="mt-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Active Leads</span>
                        <span className="text-teal-400">247</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Conversion Rate</span>
                        <span className="text-green-400">18.5%</span>
                      </div>
                    </div>
                  </div>

                  {/* Load Score */}
                  <div className="bg-slate-900/80 rounded-xl p-6 border border-slate-700/50">
                    <div className="text-center">
                      <div className="text-6xl font-bold text-red-400 mb-2">19%</div>
                      <div className="text-sm text-slate-400 mb-4">LOAD SCORE</div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400">MILES</span>
                          <span className="text-blue-400">2,847</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400">FUEL</span>
                          <span className="text-yellow-400">$1,247</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400">TIME</span>
                          <span className="text-green-400">42h 15m</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Load Board Automation */}
                  <div className="bg-slate-900/80 rounded-xl p-6 border border-slate-700/50">
                    <div className="text-sm font-medium text-slate-300 mb-4">LOAD BOARD AUTOMATION</div>
                    <div className="flex justify-center space-x-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center">
                        <div className="w-6 h-6 bg-white rounded-sm"></div>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center">
                        <div className="w-6 h-6 bg-white rounded-sm"></div>
                      </div>
                    </div>
                    <div className="text-xs text-slate-400 text-center">browser extension</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  {/* Visibility Engine */}
                  <div className="bg-slate-900/80 rounded-xl p-6 border border-slate-700/50">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-medium text-slate-300">VISIBILITY ENGINE</h3>
                      <div className="flex items-center space-x-1">
                        <div className="h-2 w-2 rounded-full bg-red-500"></div>
                        <div className="h-2 w-2 rounded-full bg-teal-400"></div>
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-white mb-2">Spotter TMS</div>
                    <div className="text-sm text-slate-400">data automation</div>
                  </div>

                  {/* Safety Automation */}
                  <div className="bg-slate-900/80 rounded-xl p-6 border border-slate-700/50">
                    <div className="text-sm font-medium text-slate-300 mb-4">SAFETY AUTOMATION</div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-orange-400 mb-2">64</div>
                      <div className="text-lg font-semibold text-orange-400">Grade D</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
