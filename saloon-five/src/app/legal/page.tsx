export default function Legal() {
    return (
        <div className="min-h-screen bg-[#F5F5F5] py-20">
            <div className="max-w-4xl mx-auto px-4">
                <h1 className="text-5xl font-bold text-center mb-12 text-[#333333] tracking-wider">LEGAL INFORMATION</h1>

                <div className="space-y-8">
                    <div className="bg-white p-8 shadow-lg border-l-4 border-[#008080]">
                        <h2 className="text-2xl font-bold mb-4 text-[#333333] tracking-wider">PRIVACY POLICY</h2>
                        <p className="text-gray-700 mb-4 font-light">
                            At Pure Salon, we respect your privacy and are committed to protecting your personal information. We collect only necessary information to provide our services and never share your data with third parties without your consent.
                        </p>
                        <p className="text-gray-700 font-light">
                            Your information is stored securely and used solely for appointment scheduling, service delivery, and communication purposes.
                        </p>
                    </div>

                    <div className="bg-white p-8 shadow-lg border-l-4 border-[#008080]">
                        <h2 className="text-2xl font-bold mb-4 text-[#333333] tracking-wider">TERMS OF SERVICE</h2>
                        <p className="text-gray-700 mb-4 font-light">
                            By booking an appointment with Pure Salon, you agree to our terms of service. We require 24-hour notice for cancellations to avoid a cancellation fee.
                        </p>
                        <p className="text-gray-700 font-light">
                            All services are provided by licensed professionals. We reserve the right to refuse service if necessary for health or safety reasons.
                        </p>
                    </div>

                    <div className="bg-white p-8 shadow-lg border-l-4 border-[#008080]">
                        <h2 className="text-2xl font-bold mb-4 text-[#333333] tracking-wider">CANCELLATION POLICY</h2>
                        <p className="text-gray-700 mb-4 font-light">
                            We understand that schedules change. Please provide at least 24 hours notice if you need to cancel or reschedule your appointment.
                        </p>
                        <p className="text-gray-700 font-light">
                            Late cancellations or no-shows may be subject to a fee of 50% of the service cost.
                        </p>
                    </div>

                    <div className="bg-white p-8 shadow-lg border-l-4 border-[#008080]">
                        <h2 className="text-2xl font-bold mb-4 text-[#333333] tracking-wider">HEALTH & SAFETY</h2>
                        <p className="text-gray-700 font-light">
                            We maintain the highest standards of cleanliness and sanitation. All tools are properly sterilized, and we follow strict health and safety protocols to ensure your wellbeing.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
