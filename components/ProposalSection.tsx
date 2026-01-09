import React, { useState } from 'react';
import { generateStrategicProposal } from '../services/geminiService';
import { StrategicPlan, ProposalSection as IProposalSection } from '../types';
import { CLIENT_SITE_URL, COMPETITOR_SITE_URL } from '../constants';

const ProposalSection: React.FC = () => {
  const [plan, setPlan] = useState<StrategicPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await generateStrategicProposal(CLIENT_SITE_URL, COMPETITOR_SITE_URL);
      setPlan(result);
    } catch (err) {
      setError("Failed to generate proposal. Please ensure your API Key is valid.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="text-gold-500 font-bold tracking-widest text-xs uppercase mb-3 block">
            Senior Architect Response
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-dark-900 mb-6">
            Strategic Migration Analysis
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            A comprehensive breakdown of how we can transform <strong>fragranceonlineshops.com</strong> into a market leader, benchmarking against <strong>maxaroma.com</strong>.
          </p>
        </div>

        {!plan && !loading && (
          <div className="flex justify-center my-12 animate-fade-in-up">
            <button 
              onClick={handleGenerate}
              className="group relative px-10 py-5 bg-dark-900 text-white font-bold uppercase tracking-widest text-sm overflow-hidden shadow-2xl hover:bg-gold-500 transition-colors duration-300 rounded-full"
            >
              <span className="relative z-10 flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
                Generate Professional Audit
              </span>
            </button>
          </div>
        )}

        {loading && (
          <div className="max-w-3xl mx-auto bg-white p-12 rounded-3xl shadow-xl border border-gray-100 text-center animate-pulse">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gold-500 mb-6"></div>
            <h3 className="text-xl font-serif text-dark-900 mb-2">Analyzing Site Architecture...</h3>
            <p className="text-gray-500 text-sm">Reviewing Core Web Vitals, UX Patterns, and Competitor Automation Features.</p>
          </div>
        )}

        {plan && (
          <div className="animate-fade-in-up space-y-8">
            {/* Executive Summary */}
            <div className="bg-white p-10 rounded-3xl shadow-md border-t-4 border-gold-500 hover:shadow-xl transition-shadow duration-300">
              <h3 className="font-serif text-2xl text-dark-900 mb-4">Executive Summary</h3>
              <p className="text-gray-700 leading-relaxed text-lg">{plan.summary}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Timeline & Budget */}
              <div className="md:col-span-1 space-y-6">
                <div className="bg-dark-900 text-white p-8 rounded-3xl hover:shadow-2xl transition-shadow duration-300">
                  <h4 className="text-gold-500 text-xs font-bold uppercase tracking-widest mb-2">Estimated Timeline</h4>
                  <p className="text-3xl font-serif">{plan.estimatedTimeline}</p>
                </div>
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                  <h4 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Budget Range</h4>
                  <p className="text-3xl font-serif text-dark-900">{plan.budgetRange}</p>
                  <p className="text-xs text-gray-500 mt-2">*Includes Design, Dev, & QA</p>
                </div>
              </div>

              {/* Detailed Sections */}
              <div className="md:col-span-2 space-y-6">
                {plan.sections.map((section, idx) => (
                  <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:translate-x-1 transition-transform duration-300">
                    <h4 className="font-serif text-xl text-dark-900 mb-4 flex items-center gap-3">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-xs font-bold text-gray-500">
                        {idx + 1}
                      </span>
                      {section.title}
                    </h4>
                    <ul className="space-y-3">
                      {section.content.map((point, i) => (
                        <li key={i} className="flex items-start text-gray-600">
                          <svg className="w-5 h-5 text-gold-500 mr-3 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            
             <div className="mt-12 p-8 bg-gray-100 text-center rounded-3xl">
                <p className="text-dark-900 font-medium mb-4">Ready to elevate your business?</p>
                <button className="px-10 py-3 bg-dark-900 text-white text-sm font-bold uppercase tracking-widest hover:bg-gold-500 transition-colors rounded-full shadow-lg">
                  Contact To Start Project
                </button>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProposalSection;