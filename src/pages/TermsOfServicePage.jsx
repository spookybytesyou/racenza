import React from 'react';

const TermsOfServicePage = () => {
  return (
    <div className="w-full min-h-screen pt-28 pb-20 px-6 sm:px-8 lg:px-12">
      <div className="max-w-4xl mx-auto bg-white/80 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-white/50 shadow-xl">
        
        {/* Header */}
        <div className="border-b border-racenza-rose/20 pb-8 mb-8">
          <h1 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2A1820] mb-4">
            Terms of Service
          </h1>
          <p className="font-inter text-sm sm:text-base text-gray-600">
            <strong className="text-racenza-gold font-semibold">Last Updated:</strong> August 14, 2026
          </p>
        </div>

        {/* Introduction */}
        <div className="font-inter text-gray-700 space-y-4 leading-relaxed text-sm sm:text-base mb-8">
          <p className="font-semibold text-base text-[#2A1820]">
            Welcome to Racenza.
          </p>
          <p>
            These Terms of Service (“Terms”) govern your access to and use of the Racenza website located at{' '}
            <a href="http://www.racenza.com/" className="text-racenza-gold font-medium underline hover:text-racenza-rose transition-colors">
              www.racenza.com
            </a>
            , as well as your interactions with Racenza and any services provided by Racenza.
          </p>
          <p>
            By accessing or using our website, contacting Racenza, or engaging Racenza for services, you agree to these Terms.
          </p>
          <p className="font-medium text-red-600/90">
            If you do not agree with these Terms, please do not use our website or services.
          </p>
        </div>

        {/* Content Sections */}
        <div className="font-inter space-y-8 text-gray-800 text-sm sm:text-base">
          
          {/* Section 1 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              1. About Racenza
            </h2>
            <p className="mb-3 leading-relaxed text-gray-700">
              Racenza provides technology consulting and digital services, which may include:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Artificial Intelligence Solutions</li>
              <li>Website Development</li>
              <li>Web Application Development</li>
              <li>Mobile Application Development</li>
              <li>SaaS Product Development</li>
              <li>Custom Software Development</li>
              <li>Business Automation</li>
              <li>UI/UX Design</li>
              <li>Technology Consulting</li>
              <li>Software Engineering</li>
              <li>Other technology and digital services</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              The services offered by Racenza may change over time and may be customized according to individual client requirements.
            </p>
          </section>

          {/* Section 2 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              2. Use of the Website
            </h2>
            <p className="mb-3 text-gray-700">
              You may use the Racenza website only for lawful purposes and in accordance with these Terms. You agree not to:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Use the website for unlawful purposes</li>
              <li>Attempt to gain unauthorized access to the website or its systems</li>
              <li>Interfere with the operation, availability, or security of the website</li>
              <li>Introduce malicious software, code, or harmful material</li>
              <li>Attempt to reverse engineer or disrupt website functionality</li>
              <li>Scrape, reproduce, copy, or commercially exploit website content without authorization</li>
              <li>Impersonate another person or organization</li>
              <li>Provide fraudulent or misleading information</li>
              <li>Use the website to violate applicable laws or regulations</li>
              <li>Attempt to compromise or circumvent website security measures</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              Racenza reserves the right to restrict or terminate access to the website where reasonably necessary.
            </p>
          </section>

          {/* Section 3 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              3. Communication With Racenza
            </h2>
            <p className="mb-3 leading-relaxed text-gray-700">
              You may contact Racenza using the contact information provided on the website. Communications may include inquiries about:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Racenza's services</li>
              <li>Potential projects</li>
              <li>Business partnerships</li>
              <li>Consultations</li>
              <li>Pricing</li>
              <li>Technical requirements</li>
              <li>General business matters</li>
            </ul>
            <p className="mb-4 text-gray-700 leading-relaxed">
              Providing your contact information or communicating with Racenza does not guarantee that Racenza will accept a project, provide a service, or enter into a business relationship.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Racenza may decide, at its discretion and subject to applicable law, whether to respond to or pursue a particular inquiry.
            </p>
          </section>

          {/* Section 4 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              4. No Automatic Contract
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              Visiting the website, sending an email, making a phone call, requesting information, discussing a potential project, or otherwise communicating with Racenza does not automatically create a contractual relationship.
            </p>
            <p className="mb-3 leading-relaxed text-gray-700">
              A project or service engagement becomes binding only when Racenza and the client enter into an applicable written agreement, proposal, statement of work, service agreement, or other legally binding arrangement. A separate agreement may define:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Project scope</li>
              <li>Deliverables</li>
              <li>Fees</li>
              <li>Payment terms</li>
              <li>Timelines</li>
              <li>Milestones</li>
              <li>Client responsibilities</li>
              <li>Intellectual property</li>
              <li>Confidentiality</li>
              <li>Support and maintenance</li>
              <li>Termination</li>
              <li>Liability</li>
              <li>Other project-specific terms</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              If a specific written agreement conflicts with these Terms, the specific written agreement will govern the applicable project or service to the extent permitted by law.
            </p>
          </section>

          {/* Section 5 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              5. Project Scope and Requirements
            </h2>
            <p className="mb-3 leading-relaxed text-gray-700">
              For projects and paid services, the scope of work should be defined and agreed upon by the parties before work begins. Changes to an agreed project scope may affect:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Project cost</li>
              <li>Delivery timelines</li>
              <li>Resources required</li>
              <li>Technical requirements</li>
              <li>Deliverables</li>
            </ul>
            <p className="mb-4 text-gray-700 leading-relaxed">
              Additional work outside the agreed scope may require additional fees or a separate written agreement.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Racenza is not responsible for delays caused by inaccurate, incomplete, or delayed information, materials, approvals, credentials, or other requirements that the client is responsible for providing.
            </p>
          </section>

          {/* Section 6 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              6. Proposals and Estimates
            </h2>
            <p className="mb-3 leading-relaxed text-gray-700">
              Racenza may provide proposals, estimates, quotations, project timelines, or other commercial information. Unless expressly stated otherwise in writing:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Estimates are not guaranteed final prices.</li>
              <li>Project timelines are estimates.</li>
              <li>Proposals may be subject to further discussion or clarification.</li>
              <li>A proposal does not create a binding project agreement until accepted by the parties.</li>
              <li>Third-party costs may be charged separately where applicable.</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              The final scope, price, timeline, and other project terms will be governed by the applicable written agreement.
            </p>
          </section>

          {/* Section 7 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              7. Client Responsibilities
            </h2>
            <p className="mb-3 leading-relaxed text-gray-700">
              Clients are responsible for providing accurate and timely information, materials, approvals, access credentials, content, and other resources reasonably required for Racenza to provide services. Clients are responsible for ensuring that materials they provide:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Are accurate and lawful</li>
              <li>Do not infringe third-party rights</li>
              <li>Are authorized for use</li>
              <li>Do not contain malicious or unlawful material</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              Client delays may affect project timelines and delivery dates.
            </p>
          </section>

          {/* Section 8 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              8. Intellectual Property
            </h2>
            <p className="mb-3 leading-relaxed text-gray-700">
              Unless otherwise agreed in writing, Racenza retains ownership of its pre-existing intellectual property and technology, including:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Software</li>
              <li>Source code</li>
              <li>Frameworks</li>
              <li>Libraries</li>
              <li>Tools</li>
              <li>Templates</li>
              <li>Algorithms</li>
              <li>Development methodologies</li>
              <li>Reusable components</li>
              <li>Internal systems</li>
              <li>General technical knowledge and know-how</li>
            </ul>
            <p className="mb-4 text-gray-700 leading-relaxed">
              Ownership and licensing of project-specific deliverables will be determined by the applicable written agreement.
            </p>
            <p className="mb-4 text-gray-700 leading-relaxed">
              Payment for services does not automatically transfer ownership of Racenza's pre-existing technology or intellectual property.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Third-party software, libraries, APIs, AI models, fonts, images, and other third-party materials may be subject to separate licenses and terms.
            </p>
          </section>

          {/* Section 9 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              9. Client Content and Materials
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              Clients retain ownership of content, documents, trademarks, data, images, and other materials they provide to Racenza, subject to the rights granted under an applicable agreement.
            </p>
            <p className="mb-4 leading-relaxed text-gray-700">
              By providing materials to Racenza, you represent that you have the necessary rights and permissions to use and provide those materials.
            </p>
            <p className="leading-relaxed text-gray-700">
              Racenza may use such materials only as reasonably necessary to provide the requested services, subject to applicable agreements and law.
            </p>
          </section>

          {/* Section 10 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              10. Confidentiality
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              Clients may provide Racenza with confidential or proprietary information.
            </p>
            <p className="mb-3 leading-relaxed text-gray-700">
              Confidentiality obligations may be established through a separate:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Non-Disclosure Agreement</li>
              <li>Master Services Agreement</li>
              <li>Statement of Work</li>
              <li>Service Agreement</li>
              <li>Other written agreement</li>
            </ul>
            <p className="mb-4 text-gray-700 leading-relaxed">
              Where a separate confidentiality agreement applies, its terms will govern the handling and protection of confidential information.
            </p>
            <p className="leading-relaxed text-gray-700 italic">
              You should avoid sending highly sensitive information through ordinary website communications unless Racenza specifically requests it through an appropriate secure process.
            </p>
          </section>

          {/* Section 11 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              11. Third-Party Services
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              Racenza may use third-party software, APIs, cloud infrastructure, hosting providers, communication services, development tools, payment providers, or other third-party services when providing certain services.
            </p>
            <p className="mb-3 leading-relaxed text-gray-700">
              Third-party services may have their own:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Terms of service</li>
              <li>Privacy policies</li>
              <li>Licenses</li>
              <li>Fees</li>
              <li>Limitations</li>
              <li>Security practices</li>
            </ul>
            <p className="mb-4 text-gray-700 leading-relaxed">
              Racenza is not responsible for the independent operation, availability, security, policies, or terms of third-party services outside Racenza's reasonable control.
            </p>
            <p className="leading-relaxed text-gray-700">
              Changes, outages, pricing changes, API changes, or discontinuation of third-party services may affect a project where the project depends on such services.
            </p>
          </section>

          {/* Section 12 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              12. Artificial Intelligence Services
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              Certain Racenza services may involve artificial intelligence, machine learning, automation, generative AI, or related technologies.
            </p>
            <p className="mb-4 leading-relaxed text-gray-700">
              AI-generated or AI-assisted results may not always be accurate, complete, reliable, or suitable for a particular purpose.
            </p>
            <p className="mb-4 leading-relaxed text-gray-700">
              Clients are responsible for reviewing and validating AI-generated or AI-assisted results before relying on them for business, legal, financial, medical, operational, or other consequential purposes.
            </p>
            <p className="mb-3 leading-relaxed text-gray-700">
              Racenza does not guarantee that AI systems will always produce:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Accurate results</li>
              <li>Error-free results</li>
              <li>Unbiased results</li>
              <li>Identical results</li>
              <li>Continuous availability</li>
            </ul>
            <p className="leading-relaxed text-gray-700">
              Project-specific AI performance, testing requirements, limitations, and acceptance criteria may be defined in the applicable project agreement.
            </p>
          </section>

          {/* Section 13 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              13. Website Content
            </h2>
            <p className="mb-3 leading-relaxed text-gray-700">
              The content available on the Racenza website is provided for general informational purposes. Website content may include:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Service descriptions</li>
              <li>Technology information</li>
              <li>Articles</li>
              <li>Images</li>
              <li>Graphics</li>
              <li>Case studies</li>
              <li>Marketing materials</li>
              <li>Other informational content</li>
            </ul>
            <p className="mb-4 text-gray-700 leading-relaxed">
              Racenza makes reasonable efforts to provide accurate information but does not guarantee that all website content will always be complete, accurate, current, or error-free.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Racenza may modify, update, remove, or replace website content at any time.
            </p>
          </section>

          {/* Section 14 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              14. Website Availability
            </h2>
            <p className="mb-3 leading-relaxed text-gray-700">
              Racenza does not guarantee that the website will always be:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Available</li>
              <li>Uninterrupted</li>
              <li>Error-free</li>
              <li>Secure</li>
              <li>Free from harmful components</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              The website may occasionally be unavailable because of maintenance, updates, technical problems, hosting issues, security incidents, or circumstances beyond Racenza's reasonable control.
            </p>
          </section>

          {/* Section 15 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              15. Disclaimers
            </h2>
            <p className="mb-3 leading-relaxed text-gray-700">
              To the maximum extent permitted by applicable law, the Racenza website and general website content are provided on an “as is” and “as available” basis. Racenza does not make warranties, express or implied, regarding:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Continuous website availability</li>
              <li>Website accuracy</li>
              <li>Fitness for a particular purpose</li>
              <li>Non-infringement</li>
              <li>Error-free operation</li>
              <li>Specific business results</li>
              <li>Specific financial results</li>
              <li>Specific project outcomes unless expressly agreed in writing</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              Any warranties applicable to a specific paid service will be governed by the applicable written agreement.
            </p>
          </section>

          {/* Section 16 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              16. Limitation of Liability
            </h2>
            <p className="mb-3 leading-relaxed text-gray-700">
              To the maximum extent permitted by applicable law, Racenza will not be liable for indirect, incidental, special, consequential, exemplary, or punitive damages arising from or related to your use of the website or services. This may include, where permitted by law:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Loss of profits</li>
              <li>Loss of revenue</li>
              <li>Loss of business opportunities</li>
              <li>Loss of data</li>
              <li>Business interruption</li>
              <li>Loss of anticipated savings</li>
              <li>Loss of goodwill</li>
            </ul>
            <p className="mb-4 text-gray-700 leading-relaxed">
              Nothing in these Terms excludes or limits liability that cannot legally be excluded or limited under applicable law.
            </p>
            <p className="text-gray-700 leading-relaxed">
              For paid projects, additional limitations of liability may be established in the applicable written agreement.
            </p>
          </section>

          {/* Section 17 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              17. Indemnification
            </h2>
            <p className="mb-3 leading-relaxed text-gray-700">
              To the extent permitted by applicable law, you agree to defend, indemnify, and hold harmless Racenza and its officers, employees, contractors, and representatives from claims, damages, liabilities, losses, costs, and expenses arising from:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Your unlawful use of the website</li>
              <li>Your violation of these Terms</li>
              <li>Your violation of applicable laws</li>
              <li>Your infringement of third-party rights</li>
              <li>Materials supplied by you</li>
              <li>Your misuse of Racenza services</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              This obligation does not apply to the extent that a claim results from Racenza's own unlawful conduct or from obligations that cannot legally be transferred to you.
            </p>
          </section>

          {/* Section 18 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              18. Payments and Fees
            </h2>
            <p className="mb-3 leading-relaxed text-gray-700">
              Where Racenza provides paid services, fees and payment terms will be specified in the applicable proposal, invoice, statement of work, service agreement, or other written agreement. Depending on the applicable agreement:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Deposits or advance payments may be required.</li>
              <li>Milestone payments may be required.</li>
              <li>Applicable taxes may be charged.</li>
              <li>Third-party expenses may be billed separately.</li>
              <li>Late payments may result in suspension of services.</li>
              <li>Additional work outside the agreed scope may incur additional charges.</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              The specific payment terms for a project will be governed by the applicable written agreement.
            </p>
          </section>

          {/* Section 19 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              19. Cancellation and Termination
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              Cancellation and termination rights for a specific project or service will generally be governed by the applicable written agreement.
            </p>
            <p className="mb-3 leading-relaxed text-gray-700">
              Racenza may suspend or terminate access to website-related services where reasonably necessary due to:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Violation of these Terms</li>
              <li>Fraudulent activity</li>
              <li>Illegal activity</li>
              <li>Security concerns</li>
              <li>Non-payment</li>
              <li>Abuse of Racenza personnel or systems</li>
              <li>Other circumstances permitted by applicable law</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              Termination does not automatically eliminate obligations that are intended to survive termination.
            </p>
          </section>

          {/* Section 20 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              20. External Links
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              The Racenza website may contain links to third-party websites or services. These links may be provided for convenience or informational purposes.
            </p>
            <p className="mb-4 leading-relaxed text-gray-700">
              Racenza does not control or guarantee the accuracy, availability, security, or privacy practices of third-party websites.
            </p>
            <p className="leading-relaxed text-gray-700">
              Accessing third-party websites is subject to their respective terms and policies.
            </p>
          </section>

          {/* Section 21 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              21. Privacy
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              Your use of the Racenza website is also subject to our Privacy Policy. Our Privacy Policy explains how Racenza may collect, use, store, and protect information associated with your use of the website.
            </p>
            <p className="leading-relaxed text-gray-700">
              The Privacy Policy is incorporated into these Terms by reference.
            </p>
          </section>

          {/* Section 22 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              22. Changes to These Terms
            </h2>
            <p className="mb-3 text-gray-700">
              Racenza may update these Terms from time to time to reflect changes in:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Our website</li>
              <li>Our services</li>
              <li>Our business operations</li>
              <li>Technology</li>
              <li>Applicable laws</li>
              <li>Our policies</li>
            </ul>
            <p className="mb-4 text-gray-700 leading-relaxed">
              When we make changes, we will update the “Last Updated” date at the top of this page.
            </p>
            <p className="mb-4 text-gray-700 leading-relaxed">
              Your continued use of the website after updated Terms are published may constitute acceptance of the updated Terms to the extent permitted by applicable law.
            </p>
            <p className="leading-relaxed text-gray-700">
              For existing projects, the applicable signed or accepted agreement will continue to govern that project unless otherwise agreed by the parties.
            </p>
          </section>

          {/* Section 23 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              23. Governing Law
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              These Terms shall be governed by the laws applicable to Racenza and its operations, without regard to conflict-of-law principles, except where applicable law requires otherwise.
            </p>
            <p className="mb-4 leading-relaxed text-gray-700">
              Any dispute arising from your use of the website or services shall be handled in accordance with the dispute-resolution provisions of any applicable written agreement.
            </p>
            <p className="leading-relaxed text-gray-700">
              Where no separate written agreement contains dispute-resolution provisions, disputes shall be subject to the jurisdiction of a court having appropriate jurisdiction over the matter, subject to applicable law.
            </p>
          </section>

          {/* Section 24 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              24. Severability
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              If any provision of these Terms is determined to be invalid, unlawful, or unenforceable, that provision shall be limited or removed to the minimum extent necessary.
            </p>
            <p className="leading-relaxed text-gray-700">
              The remaining provisions will continue in full force and effect to the extent permitted by law.
            </p>
          </section>

          {/* Section 25 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              25. No Waiver
            </h2>
            <p className="leading-relaxed text-gray-700">
              If Racenza does not immediately enforce any provision of these Terms, this does not constitute a waiver of Racenza's right to enforce that provision or any other provision in the future.
            </p>
          </section>

          {/* Section 26 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              26. Entire Agreement
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              These Terms and the Privacy Policy govern your general use of the Racenza website.
            </p>
            <p className="leading-relaxed text-gray-700">
              For specific projects or paid services, the applicable proposal, statement of work, service agreement, or other written contract will govern the specific commercial relationship and project requirements.
            </p>
          </section>

          {/* Section 27 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              27. Contact Racenza
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              If you have questions regarding these Terms of Service, please contact us.
            </p>
            <div className="bg-white/80 p-4 rounded-lg border border-racenza-rose/20 text-gray-700 space-y-1 font-medium">
              <p className="font-bold text-[#2A1820]">Racenza</p>
              <p>167 Madison Ave. Suite 205</p>
              <p>New York, NY 10016</p>
              <p>United States</p>
              <p>Email: <a href="mailto:info@racenza.com" className="text-racenza-gold hover:underline">info@racenza.com</a></p>
              <p>Phone: 1-800-815-1554</p>
              <p>Website: <a href="http://www.racenza.com/" className="text-racenza-gold hover:underline">www.racenza.com</a></p>
            </div>
          </section>

        </div>

        {/* Footer Copyright */}
        <div className="border-t border-racenza-rose/20 pt-6 mt-12 text-center text-xs text-gray-500 font-inter">
          © 2026 Racenza. All rights reserved.
        </div>

      </div>
    </div>
  );
};

export default TermsOfServicePage;
