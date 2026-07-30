import ApplicationForm from "./ApplicationForm";

export const metadata = {
    title: "Application",
    description: "Submit your application",
};

export default function ApplyPage() {
    return (
        <main className="min-h-screen bg-background py-20 px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
                <div className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
                        Application Form
                    </h1>
                    <p className="text-lg text-gray-700 font-mono">
                        Tell us about yourself and your interest in joining our team.
                    </p>
                </div>

                <ApplicationForm />
            </div>
        </main>
    );
}
