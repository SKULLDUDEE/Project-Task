'use client';

import { useState } from 'react';

export default function OrganizationsAndFAQ() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqs = [
    {
      question: 'What is the ScaffoldingGen CLI Tool?',
      answer:
        'It’s a CLI tool that helps developers quickly scaffold projects with best practices built-in.',
    },
    {
      question: 'How do I install the ScaffoldGen CLI Tool?',
      answer:
        'Install it globally using npm or yarn: npm install -g scaffoldgen-cli or yarn global add scaffoldgen-cli.',
    },
    {
      question: 'What features does it have?',
      answer:
        'It supports templates, interactive setup, and component generation for smooth workflows.',
    },
    {
      question: 'How can I contribute?',
      answer:
        'Fork the repo, make your improvements, and submit a pull request on GitHub.',
    },
    {
      question: 'Is it free to use?',
      answer:
        'Yes, it’s completely free and open-source for both personal and commercial projects.',
    },
    {
      question: 'Where can I get support?',
      answer:
        'Check our documentation, GitHub issues, or join our Discord for help.',
    },
  ];

  return (
    <section className="w-full bg-black pt-40 pb-28 md:pt-52 md:pb-36 px-6 sm:px-10 md:px-16">
      <div className="w-full flex flex-col items-center gap-20">
        {/* =================== Organizations Section =================== */}
        <div className="mt-10 max-w-[1200px] mx-auto flex flex-col items-center">
          <h2 className="text-white text-3xl sm:text-4xl font-bold text-center mb-10">
            Organizations
          </h2>

          <div className="flex justify-center w-full">
            <div
              className="w-full max-w-xs rounded-lg flex flex-col items-center justify-center p-8 transition-transform duration-300 hover:scale-105"
              style={{
                background:
                  'linear-gradient(90deg, #0B0B0A 45.3%, #371D0F 100%)',
                minHeight: '220px',
              }}
            >
              <div className="w-12 h-12 rounded-lg border border-gray-700 flex items-center justify-center mb-5">
                <svg
                  className="w-6 h-6 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>

              <h3 className="text-white text-lg font-semibold text-center">
                Resourcio Community
              </h3>
            </div>
          </div>
        </div>

        {/* =================== FAQ Section =================== */}
        <div className="max-w-[1200px] mx-auto flex flex-col items-center">
          <h2 className="text-white text-3xl sm:text-4xl font-bold text-center mb-16">
            FAQ
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 place-items-center w-full">
            {faqs.map((faq, index) => (
              <div
                key={index}
                onClick={() => toggleFAQ(index)}
                className="w-full max-w-[340px] rounded-lg cursor-pointer transition-all duration-300 hover:ring-1 hover:ring-gray-700 hover:shadow-lg flex flex-col items-center justify-center text-center px-6 py-8"
                style={{
                  background:
                    'linear-gradient(90deg, #0B0B0A 45.3%, #371D0F 100%)',
                  minHeight: '180px',
                }}
              >
                <div className="w-full flex flex-col items-center justify-center">
                  <div className="flex items-center justify-center gap-3 mb-3">
                    <h3 className="text-white text-base sm:text-lg font-medium leading-snug">
                      {faq.question}
                    </h3>
                    <svg
                      className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
                        openFAQ === index ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>

                  <div
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openFAQ === index ? 'max-h-48 mt-2' : 'max-h-0'
                    }`}
                  >
                    <p className="text-gray-400 text-sm leading-relaxed text-center">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
