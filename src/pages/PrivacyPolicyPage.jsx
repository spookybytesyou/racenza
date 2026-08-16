import React from 'react';

const PrivacyPolicyPage = () => {
  return (
    <div className="w-full min-h-screen pt-28 pb-20 px-6 sm:px-8 lg:px-12">
      <div className="max-w-4xl mx-auto bg-white/80 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-white/50 shadow-xl">
        
        {/* Header */}
        <div className="border-b border-racenza-rose/20 pb-8 mb-8">
          <h1 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2A1820] mb-4">
            Privacy Policy
          </h1>
          <p className="font-inter text-sm sm:text-base text-gray-600">
            <strong className="text-racenza-gold font-semibold">Last Updated:</strong> August 14, 2026
          </p>
        </div>

        {/* Introduction */}
        <div className="font-inter text-gray-700 space-y-4 leading-relaxed text-sm sm:text-base mb-8">
          <p>
            Racenza (“Racenza,” “we,” “us,” or “our”) respects your privacy and is committed to protecting the information of visitors to our website.
          </p>
          <p>
            This Privacy Policy explains how Racenza may collect, use, and protect information when you visit{' '}
            <a href="http://www.racenza.com/" className="text-racenza-gold font-medium underline hover:text-racenza-rose transition-colors">
              www.racenza.com
            </a>{' '}
            or communicate with us through the contact information provided on our website.
          </p>
        </div>

        {/* Content Sections */}
        <div className="font-inter space-y-8 text-gray-800 text-sm sm:text-base">
          
          {/* Section 1 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              1. About Racenza
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              Racenza is a technology and business services company providing technology consulting, software development, artificial intelligence solutions, automation, digital transformation, SaaS development, web and mobile application development, and related services.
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

          {/* Section 2 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              2. Information We Collect
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              Racenza does not currently provide contact, consultation, registration, account creation, payment, or file-upload forms on its website.
            </p>
            <p className="mb-4 leading-relaxed text-gray-700">
              We may nevertheless receive limited information depending on how you interact with our website or communicate with us.
            </p>
            
            <h3 className="font-playfair font-semibold text-lg text-[#2A1820] mt-6 mb-2">
              2.1 Information You Voluntarily Provide
            </h3>
            <p className="mb-3 text-gray-700">
              If you contact Racenza directly using the email address, telephone number, or other contact information displayed on our website, we may receive information that you voluntarily provide. This may include:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Your name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Company or organization information</li>
              <li>Information contained in your communication</li>
              <li>Other information you choose to provide</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              We use this information only as reasonably necessary to respond to your communication and conduct legitimate business activities.
            </p>

            <h3 className="font-playfair font-semibold text-lg text-[#2A1820] mt-6 mb-2">
              2.2 Automatically Collected Information
            </h3>
            <p className="mb-3 text-gray-700">
              When you visit our website, certain technical information may be automatically collected by our website hosting provider, security systems, analytics tools, or other technologies used to operate the website. Depending on the technologies currently implemented, this information may include:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>IP address</li>
              <li>Browser type and version</li>
              <li>Device type</li>
              <li>Operating system</li>
              <li>Pages visited</li>
              <li>Date and time of access</li>
              <li>Referring URL</li>
              <li>General website usage information</li>
              <li>Technical and security information</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              This information may be used to operate, maintain, secure, troubleshoot, and improve the website.
            </p>
          </section>

          {/* Section 3 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              3. How We Use Information
            </h2>
            <p className="mb-3 text-gray-700">
              Racenza may use information for legitimate business and website-related purposes, including:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-gray-700 mb-4 pl-2">
              <li>Responding to communications</li>
              <li>Providing information about our services</li>
              <li>Maintaining and operating our website</li>
              <li>Improving website functionality and performance</li>
              <li>Monitoring website security</li>
              <li>Detecting and preventing abuse, fraud, or unauthorized activity</li>
              <li>Maintaining business records</li>
              <li>Complying with applicable legal obligations</li>
              <li>Protecting our legal rights and interests</li>
            </ul>
            <p className="text-gray-700 font-semibold bg-racenza-rose/10 p-3 rounded-lg border border-racenza-rose/20">
              Racenza does not sell personal information as part of its ordinary business operations.
            </p>
          </section>

          {/* Section 4 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              4. Cookies and Similar Technologies
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              Racenza may use cookies and similar technologies that are necessary for the operation, security, and functionality of the website.
            </p>
            <p className="mb-3 leading-relaxed text-gray-700">
              Depending on the technologies implemented on the website, we may also use analytics or similar technologies to understand website usage and improve website performance. Cookies and similar technologies may be used for purposes including:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Website functionality</li>
              <li>Security</li>
              <li>Session management</li>
              <li>Performance</li>
              <li>Analytics</li>
              <li>Understanding website traffic</li>
              <li>Improving user experience</li>
            </ul>
            <p className="mb-4 text-gray-700 leading-relaxed">
              You can generally control cookies through your web browser settings.
            </p>
            <p className="text-gray-700 leading-relaxed">
              If Racenza introduces non-essential cookies, advertising technologies, or other tracking technologies that require additional notice or consent under applicable law, we may provide additional disclosures or consent mechanisms.
            </p>
          </section>

          {/* Section 5 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              5. Third-Party Service Providers
            </h2>
            <p className="mb-3 text-gray-700">
              Racenza may use trusted third-party providers to operate and maintain its website and business. These providers may include:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Website hosting providers</li>
              <li>Cloud infrastructure providers</li>
              <li>Security providers</li>
              <li>Analytics providers</li>
              <li>Email and communication providers</li>
              <li>IT service providers</li>
              <li>Other technology providers</li>
            </ul>
            <p className="mb-4 text-gray-700 leading-relaxed">
              These providers may process limited information as reasonably necessary to provide their services.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Racenza does not authorize service providers to use personal information obtained through Racenza's website for unrelated purposes, except where permitted or required by law.
            </p>
          </section>

          {/* Section 6 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              6. Legal Disclosures
            </h2>
            <p className="mb-3 text-gray-700">
              Racenza may disclose information when reasonably necessary to:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Comply with applicable laws or regulations</li>
              <li>Respond to valid legal processes or governmental requests</li>
              <li>Protect the rights, property, or safety of Racenza or others</li>
              <li>Investigate fraud, security incidents, or unlawful activity</li>
              <li>Enforce our agreements and policies</li>
              <li>Establish, exercise, or defend legal claims</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              Information may also be disclosed in connection with a merger, acquisition, restructuring, financing, sale of assets, or similar business transaction, subject to applicable law.
            </p>
          </section>

          {/* Section 7 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              7. Data Retention
            </h2>
            <p className="mb-3 leading-relaxed text-gray-700">
              Racenza retains information only for as long as reasonably necessary for the purposes described in this Privacy Policy or as required by applicable law. The length of time information is retained may depend on:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>The nature of the information</li>
              <li>The purpose for which it was obtained</li>
              <li>Our business relationship with you</li>
              <li>Legal or regulatory requirements</li>
              <li>Accounting or recordkeeping requirements</li>
              <li>Security requirements</li>
              <li>The need to establish, exercise, or defend legal claims</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              When information is no longer reasonably required, Racenza may delete, anonymize, or securely dispose of it, subject to applicable legal and legitimate business requirements.
            </p>
          </section>

          {/* Section 8 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              8. Data Security
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              Racenza takes reasonable administrative, technical, and organizational measures designed to protect information against unauthorized access, misuse, alteration, disclosure, loss, or destruction.
            </p>
            <p className="mb-4 leading-relaxed text-gray-700">
              However, no website, internet transmission, electronic communication, or storage system can be guaranteed to be completely secure.
            </p>
            <p className="leading-relaxed text-gray-700">
              Accordingly, Racenza cannot guarantee the absolute security of information transmitted through or stored by electronic systems.
            </p>
          </section>

          {/* Section 9 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              9. Your Privacy Rights
            </h2>
            <p className="mb-3 leading-relaxed text-gray-700">
              Depending on your location and applicable law, you may have certain rights regarding your personal information. These rights may include:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Requesting access to personal information we hold about you</li>
              <li>Requesting correction of inaccurate information</li>
              <li>Requesting deletion of personal information</li>
              <li>Requesting information about how personal information is collected, used, or disclosed</li>
              <li>Objecting to or restricting certain processing activities where applicable</li>
              <li>Requesting a copy of certain information where applicable</li>
              <li>Exercising other rights provided by applicable privacy laws</li>
            </ul>
            <p className="mb-4 text-gray-700 leading-relaxed">
              Your rights may vary depending on your location and applicable law.
            </p>
            <p className="mb-4 text-gray-700 leading-relaxed">
              Racenza may need to verify your identity before processing certain requests.
            </p>
            <p className="text-gray-700 leading-relaxed">
              To submit a privacy-related request, please contact us using the information provided below.
            </p>
          </section>

          {/* Section 10 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              10. California Privacy Rights
            </h2>
            <p className="mb-3 leading-relaxed text-gray-700">
              If you are a California resident, you may have additional rights under applicable California privacy laws, including the California Consumer Privacy Act (CCPA), as amended. Depending on applicable law, these rights may include:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>The right to know about personal information collected about you</li>
              <li>The right to access personal information</li>
              <li>The right to correct inaccurate personal information</li>
              <li>The right to request deletion of personal information</li>
              <li>The right to know certain information about how personal information is used or disclosed</li>
              <li>The right to opt out of certain sales or sharing of personal information</li>
              <li>The right to limit certain uses of sensitive personal information where applicable</li>
              <li>The right not to receive discriminatory treatment for exercising applicable privacy rights</li>
            </ul>
            <p className="mb-4 text-gray-700 leading-relaxed font-semibold">
              Racenza does not sell personal information for monetary consideration as part of its ordinary business operations.
            </p>
            <p className="text-gray-700 leading-relaxed">
              To submit a privacy request, contact: Email: <a href="mailto:info@racenza.com" className="text-racenza-gold hover:underline">info@racenza.com</a>. Racenza may request information reasonably necessary to verify your identity and the legitimacy of your request.
            </p>
          </section>

          {/* Section 11 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              11. International Visitors
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              Racenza operates in the United States.
            </p>
            <p className="mb-4 leading-relaxed text-gray-700">
              If you access our website from outside the United States, information collected through your interaction with the website may be transferred to, processed, or stored in the United States or other locations where Racenza or its authorized service providers operate.
            </p>
            <p className="mb-4 leading-relaxed text-gray-700">
              Privacy laws may differ between countries.
            </p>
            <p className="leading-relaxed text-gray-700">
              Where required by applicable law, Racenza will take reasonable measures when transferring or processing personal information internationally.
            </p>
          </section>

          {/* Section 12 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              12. Children's Privacy
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              The Racenza website is intended for general audiences and business users and is not directed toward children under the age of 13.
            </p>
            <p className="mb-4 leading-relaxed text-gray-700">
              Racenza does not knowingly collect personal information from children under 13.
            </p>
            <p className="leading-relaxed text-gray-700">
              If we become aware that personal information has been collected from a child under 13 without appropriate authorization, we will take reasonable steps to delete such information.
            </p>
          </section>

          {/* Section 13 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              13. Third-Party Websites
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              The Racenza website may contain links to third-party websites, platforms, or services.
            </p>
            <p className="mb-4 leading-relaxed text-gray-700">
              Racenza does not control the privacy practices, security, content, or policies of third-party websites.
            </p>
            <p className="mb-4 leading-relaxed text-gray-700">
              If you access a third-party website through a link on our website, that website's own privacy policy and terms may apply.
            </p>
            <p className="leading-relaxed text-gray-700">
              We encourage you to review the privacy policies of third-party websites before providing personal information.
            </p>
          </section>

          {/* Section 14 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              14. Changes to This Privacy Policy
            </h2>
            <p className="mb-3 text-gray-700">
              Racenza may update this Privacy Policy from time to time to reflect changes in:
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-700 mb-4 pl-2">
              <li>Our website</li>
              <li>Our services</li>
              <li>Our business operations</li>
              <li>Technology</li>
              <li>Privacy practices</li>
              <li>Applicable laws or regulations</li>
            </ul>
            <p className="mb-4 text-gray-700 leading-relaxed">
              When we make changes, we will update the “Last Updated” date at the top of this page.
            </p>
            <p className="text-gray-700 leading-relaxed">
              We encourage you to review this Privacy Policy periodically.
            </p>
          </section>

          {/* Section 15 */}
          <section className="bg-white/50 rounded-xl p-6 border border-gray-100 shadow-sm">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#2A1820] mb-4">
              15. Contact Us
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              If you have questions about this Privacy Policy or would like to submit a privacy-related request, please contact us.
            </p>
            <div className="bg-white/80 p-4 rounded-lg border border-racenza-rose/20 text-gray-700 space-y-1 font-medium mb-4">
              <p className="font-bold text-[#2A1820]">Racenza</p>
              <p>167 Madison Ave. Suite 205</p>
              <p>New York, NY 10016</p>
              <p>United States</p>
              <p>Email: <a href="mailto:info@racenza.com" className="text-racenza-gold hover:underline">info@racenza.com</a></p>
              <p>Phone: 1-800-815-1554</p>
              <p>Website: <a href="http://www.racenza.com/" className="text-racenza-gold hover:underline">www.racenza.com</a></p>
            </div>
            <p className="text-gray-700 italic">
              For privacy-related requests, you may include “Privacy Request” in the subject line of your email.
            </p>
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

export default PrivacyPolicyPage;
