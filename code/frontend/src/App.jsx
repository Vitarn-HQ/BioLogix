import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Pill, AlertTriangle, Shield, Activity, FlaskConical, CheckCircle, Zap, Microscope } from 'lucide-react'

function App() {
  const [interactions, setInteractions] = useState([
    { id: 1, drug1: 'Aspirin', drug2: 'Warfarin', severity: 'high', description: 'Increased bleeding risk', confidence: 95 },
    { id: 2, drug1: 'Lisinopril', drug2: 'Potassium', severity: 'medium', description: 'Hyperkalemia risk', confidence: 88 },
    { id: 3, drug1: 'Metformin', drug2: 'Contrast Dye', severity: 'high', description: 'Lactic acidosis risk', confidence: 92 },
    { id: 4, drug1: 'SSRI', drug2: 'MAOI', severity: 'critical', description: 'Serotonin syndrome', confidence: 99 },
  ])
  const [isSimulating, setIsSimulating] = useState(true)
  const [safetyScore, setSafetyScore] = useState(78)

  useEffect(() => {
    const interval = setInterval(() => {
      if (isSimulating) {
        setSafetyScore(prev => Math.max(0, Math.min(100, prev + (Math.random() - 0.5) * 4)))
      }
    }, 3000)
    return () => clearInterval(interval)
  }, [isSimulating])

  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'critical': return 'from-red-600 to-red-500'
      case 'high': return 'from-orange-500 to-red-500'
      case 'medium': return 'from-yellow-500 to-amber-500'
      case 'low': return 'from-green-500 to-emerald-500'
      default: return 'from-gray-500 to-slate-500'
    }
  }

  const criticalCount = interactions.filter(i => i.severity === 'critical').length
  const highCount = interactions.filter(i => i.severity === 'high').length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-900/20 to-slate-900 p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-teal-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent mb-4"
          >
            BioLogix
          </motion.h1>
          <p className="text-gray-400 text-lg">Drug Interaction and Safety Simulation Engine</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Shield className="w-5 h-5 text-teal-400" />
                Safety Analysis
              </h2>
              
              <div className="text-center mb-6">
                <motion.div
                  animate={{ rotate: isSimulating ? 360 : 0 }}
                  transition={{ duration: 10, repeat: isSimulating ? Infinity : 0, ease: "linear" }}
                  className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center mb-4"
                >
                  <Microscope className="w-12 h-12 text-white" />
                </motion.div>
                <div className="text-5xl font-bold mb-2">{safetyScore.toFixed(0)}</div>
                <div className="text-gray-400">Safety Score</div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                    <span className="text-sm">Critical</span>
                  </div>
                  <span className="text-red-400 text-sm">{criticalCount}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-orange-400" />
                    <span className="text-sm">High Risk</span>
                  </div>
                  <span className="text-orange-400 text-sm">{highCount}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm">AI Simulating</span>
                  </div>
                  <span className={isSimulating ? 'text-green-400' : 'text-gray-400'} text-sm>
                    {isSimulating ? 'Active' : 'Paused'}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <FlaskConical className="w-5 h-5 text-teal-400" />
                Drug Database
              </h2>
              
              <div className="space-y-2">
                <div className="p-3 bg-teal-500/10 rounded-lg border border-teal-500/20">
                  <div className="text-sm font-medium">Total Drugs</div>
                  <div className="text-lg font-bold text-teal-400">12,458</div>
                </div>
                <div className="p-3 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
                  <div className="text-sm font-medium">Interactions</div>
                  <div className="text-lg font-bold text-cyan-400">45,892</div>
                </div>
                <div className="p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                  <div className="text-sm font-medium">Last Updated</div>
                  <div className="text-lg font-bold text-emerald-400">Today</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Pill className="w-5 h-5 text-teal-400" />
                Drug Interactions
              </h2>

              <div className="space-y-4">
                {interactions.map((interaction) => (
                  <motion.div
                    key={interaction.id}
                    whileHover={{ scale: 1.01 }}
                    className="p-4 bg-white/5 rounded-xl border border-white/10"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{interaction.drug1}</span>
                        <span className="text-gray-400">+</span>
                        <span className="font-medium">{interaction.drug2}</span>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getSeverityColor(interaction.severity)}`}>
                        {interaction.severity.toUpperCase()}
                      </span>
                    </div>

                    <p className="text-gray-400 text-sm mb-3">{interaction.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-teal-400" />
                        <span className="text-sm">Confidence: {interaction.confidence}%</span>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="px-4 py-1 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-lg text-sm font-semibold hover:from-teal-600 hover:to-cyan-600 transition-all"
                      >
                        View Details
                      </motion.button>
                    </div>

                    <div className="w-full bg-white/10 rounded-full h-2 mt-3">
                      <motion.div
                        className="h-2 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${interaction.confidence}%` }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-teal-400">{interactions.length}</div>
            <div className="text-gray-400 text-sm">Active Interactions</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-cyan-400">{safetyScore.toFixed(0)}</div>
            <div className="text-gray-400 text-sm">Safety Score</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white-10">
            <div className="text-2xl font-bold text-emerald-400">AI</div>
            <div className="text-gray-400 text-sm">Simulation Engine</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white-10">
            <div className="text-2xl font-bold text-green-400">99.8%</div>
            <div className="text-gray-400 text-sm">Accuracy</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
