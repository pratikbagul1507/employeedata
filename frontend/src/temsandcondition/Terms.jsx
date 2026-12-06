import React from 'react'
import { useNavigate } from 'react-router-dom'

const TermsAndConditions = () => {
  const navigate = useNavigate();

  const handleprint = ()=>{
    window.print();
  }
  
  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white border border-slate-200/80 p-8 sm:p-12 rounded-2xl shadow-xl shadow-slate-100">
        
        <div className="border-b border-slate-100 pb-6 mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">
            Terms and Conditions
          </h1>
          <p className="text-sm text-slate-400">
            Last updated: August 4, 2026
          </p>
        </div>

        <div className="space-y-8 text-slate-600 text-sm sm:text-base leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-slate-900 mb-3">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing and using this platform, you agree to be bound by these Terms and Conditions and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-slate-900 mb-3">
              2. User Accounts and Security
            </h2>
            <p className="mb-3">
              To access certain features of the dashboard, you must register for an account. You agree to provide accurate, current, and complete information during the registration process.
            </p>
            <p>
              You are entirely responsible for maintaining the confidentiality of your account credentials. You agree to notify us immediately of any unauthorized use of your account.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-slate-900 mb-3">
              3. Use License
            </h2>
            <p className="mb-3">
              Permission is granted to temporarily download one copy of the materials on the company website for personal, non-commercial transitory viewing only. Under this license, you may not:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-500">
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose</li>
              <li>Attempt to decompile or reverse engineer any software contained on the platform</li>
              <li>Remove any copyright or other proprietary notations from the materials</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-slate-900 mb-3">
              4. Data Privacy
            </h2>
            <p>
              Your privacy is important to us. Our Privacy Policy governs the collection, use, and disclosure of your personal information. By using our platform, you consent to the collection and use of this data as outlined in our policy.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-slate-900 mb-3">
              5. Limitation of Liability
            </h2>
            <p>
              In no event shall the company or its suppliers be liable for any damages arising out of the use or inability to use the materials on the platform, even if notified orally or in writing of the possibility of such damage.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-slate-900 mb-3">
              6. Governing Law
            </h2>
            <p>
              These terms and conditions are governed by and construed in accordance with the laws of your jurisdiction, and you irrevocably submit to the exclusive jurisdiction of the courts in that state or location.
            </p>
          </section>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-400">
            © 2026 Company Name. All rights reserved.
          </p>
          <div className="flex gap-4">
            <button onClick={handleprint} className="px-4 py-2 text-sm text-slate-500 hover:text-slate-900 transition-colors">
              Print
            </button>
            <button 
              onClick={() => navigate("/register")} 
              className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm rounded-lg shadow-sm transition-colors duration-200"
            >
              Accept Terms
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default TermsAndConditions
