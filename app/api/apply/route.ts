import { NextResponse } from "next/server";

export async function POST(req: Request) {
    const { fullName, email, phone, experience, position, portfolio, linkedin, message } = await req.json();
    const webhookUrl = process.env.DISCORD_JOBS_WEBHOOK_URL;

    if (!webhookUrl) {
        return NextResponse.json({ error: "Missing Discord webhook URL" }, { status: 500 });
    }

    try {
        const response = await fetch(webhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                content: "📝 **New Application Received!**",
                embeds: [
                    {
                        title: "Application Profile",
                        color: 0x5865f2,
                        fields: [
                            { name: "Full Name", value: fullName || "N/A", inline: true },
                            { name: "Email", value: email || "N/A", inline: true },
                            { name: "Phone", value: phone || "N/A", inline: true },
                            { name: "Experience Level", value: experience || "N/A", inline: true },
                            { name: "Position Interest", value: position || "N/A" },
                            { name: "Portfolio", value: portfolio || "N/A" },
                            { name: "LinkedIn", value: linkedin || "N/A" },
                            { name: "Message", value: message || "No additional message" },
                        ],
                        footer: { text: "Bytedocker" },
                        timestamp: new Date(),
                    },
                ],
            }),
        });

        if (!response.ok) {
            throw new Error("Discord responded with an error");
        }

        return NextResponse.json({ message: "Application submitted successfully!" }, { status: 200 });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Failed to submit application." }, { status: 500 });
    }
}
