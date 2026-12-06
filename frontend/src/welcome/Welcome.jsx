import React, { useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Welcome = () => {
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      const response = await axios.post('http://localhost:3000/logout', {}, {
        withCredentials: true
      });
      if (response.status === 200) {
        navigate('/login');
      }
    } catch (error) {
      console.error('Logout failed:', error);
      alert('Logout failed. Please try again.');
      setIsLoggingOut(false);
    }
  };
  
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
   
        <div className="bg-white border border-slate-200/80 rounded-2xl p-8 sm:p-10 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="space-y-4 max-w-xl relative z-10 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Account Active
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Welcome to your Dashboard
            </h1>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Your registration is verified. Access real-time infrastructure metrics, developer tools, and operational controls from your consolidated pipeline panel.
            </p>
            <div className="pt-2 flex flex-wrap gap-3 justify-center md:justify-start">
              <button className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm rounded-lg shadow-sm transition-colors">
                Add Employee
              </button>
              <button className="px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-700 font-medium text-sm rounded-lg border border-slate-200 shadow-sm transition-colors">
                View Docs
              </button>
              <button 
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-medium text-sm rounded-lg shadow-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoggingOut ? 'Logging out...' : 'Logout'}
              </button>
            </div>
          </div>
          
    
          <div className="w-full max-w-[340px] aspect-video sm:aspect-square md:w-80 bg-slate-950 rounded-xl p-5 shadow-inner border border-slate-800 flex flex-col justify-between font-mono relative overflow-hidden shrink-0">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/40"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/40"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/40"></span>
              </div>
              <span className="text-[10px] text-slate-500">live_node_cluster</span>
            </div>
            <div className="space-y-2 py-4 flex-1 flex flex-col justify-center">
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span className="text-emerald-400">✓</span> <span>API Gateway</span>
                <span className="ml-auto text-[10px] text-slate-600">24ms</span>
              </div>
              <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full w-[85%] rounded-full"></div>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-400 pt-2">
                <span className="text-purple-400">⚡</span> <span>Data Stream</span>
                <span className="ml-auto text-[10px] text-slate-600">99.9%</span>
              </div>
              <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                <div className="bg-purple-500 h-full w-[94%] rounded-full"></div>
              </div>
            </div>
            <div className="text-[10px] text-slate-500 border-t border-slate-800 pt-2 flex justify-between">
              <span>Secure Layer: TLS 1.3</span>
              <span className="text-emerald-400">Online</span>
            </div>
          </div>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-white border border-slate-200/80 p-6 rounded-xl shadow-sm hover:border-slate-300 transition-colors group">
            <div className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-center mb-4 text-slate-700 font-semibold group-hover:bg-slate-900 group-hover:text-white transition-colors">
              01
            </div>
            <h3 className="font-semibold text-slate-900 mb-1">Secure Environment</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Fully encrypted multi-tenant control architecture safeguarding workspace operations.
            </p>
          </div>

          <div className="bg-white border border-slate-200/80 p-6 rounded-xl shadow-sm hover:border-slate-300 transition-colors group">
            <div className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-center mb-4 text-slate-700 font-semibold group-hover:bg-slate-900 group-hover:text-white transition-colors">
              02
            </div>
            <h3 className="font-semibold text-slate-900 mb-1">Developer API Kits</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Integrate data endpoints seamlessly utilizing custom system configuration structures.
            </p>
          </div>

          <div className="bg-white border border-slate-200/80 p-6 rounded-xl shadow-sm hover:border-slate-300 transition-colors group">
            <div className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-center mb-4 text-slate-700 font-semibold group-hover:bg-slate-900 group-hover:text-white transition-colors">
              03
            </div>
            <h3 className="font-semibold text-slate-900 mb-1">Performance Audits</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Track operational runtime latency metrics directly within analytics panels.
            </p>
          </div>

        </div>

      </div>
    </div>
  )
}

export default Welcome
