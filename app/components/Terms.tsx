export default function Terms() {
  return (
    <section id="terms" className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-10">
          Terms of Service &amp; Privacy Policy
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Terms of Service */}
          <div>
            <h3 className="text-lg font-bold text-[#1976d2] mb-4">
              Terms of Service
            </h3>
            <p className="text-xs text-gray-500 mb-4">
              Last Updated: December 7, 2024
            </p>
            <p className="text-sm text-gray-600 mb-4">
              Welcome to TubeNotes! By using our Chrome extension (the
              &quot;Extension&quot;), you agree to the following terms:
            </p>
            <div className="space-y-4 text-sm text-gray-600">
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">
                  Use at Your Own Risk
                </h4>
                <p>
                  TubeNotes provides AI-generated summaries and outlines of
                  YouTube videos. We make no guarantees about the accuracy,
                  reliability, or suitability of the summaries provided. Use of
                  the Extension is entirely at your own risk.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">
                  Data Processing
                </h4>
                <p>
                  TubeNotes processes YouTube video transcripts by sending them
                  to AI services such as ChatGPT, Google Gemini, and others for
                  generating summaries. While TubeNotes itself does not store or
                  transmit personal data, these external AI services may process
                  the provided transcript data. All data, including summaries
                  and user preferences, is stored locally on your computer.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">
                  No Warranty
                </h4>
                <p>
                  The Extension is provided &quot;as is&quot; without any
                  warranties, express or implied. We disclaim all liability for
                  any issues that arise from the use of TubeNotes.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">
                  No Responsibility for Third-Party Content
                </h4>
                <p>
                  TubeNotes operates independently of YouTube and is not
                  affiliated with or endorsed by YouTube. We are not responsible
                  for any content on YouTube or any actions taken by YouTube.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">
                  Changes to Terms
                </h4>
                <p>
                  We may update these terms at any time. Continued use of the
                  Extension after changes means you accept the revised terms.
                </p>
              </div>
            </div>
          </div>

          {/* Privacy Policy */}
          <div id="privacy">
            <h3 className="text-lg font-bold text-[#1976d2] mb-4">
              Privacy Policy
            </h3>
            <div className="space-y-4 text-sm text-gray-600">
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">
                  Limited Data Processing
                </h4>
                <p>
                  TubeNotes does not collect, store, or share personal data.
                  However, it does send transcript data to AI services such as
                  ChatGPT, Google Gemini, and others to generate summaries. All
                  information, including AI-generated summaries, is stored
                  locally on your device.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">
                  Policy Changes
                </h4>
                <p>
                  We may update this Privacy Policy periodically. Any changes
                  will be reflected in the Extension.
                </p>
              </div>
              <p className="pt-2 text-gray-500 italic">
                By using TubeNotes, you acknowledge and agree to these terms and
                policies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
