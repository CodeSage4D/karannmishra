import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// For local development, this writes to a local JSON file.
// IMPORTANT: In production (e.g. Vercel), the file system is read-only or ephemeral.
// You should connect this route to Supabase, Firebase, or MongoDB to store records permanently.

export async function POST(req: Request) {
    try {
        const data = await req.json();

        // Attempt to extract IP if deployed behind proxy (like Vercel)
        const ip = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "Unknown IP";

        const record = {
            ...data,
            ip,
            serverTimestamp: new Date().toISOString()
        };

        if (process.env.NODE_ENV === 'development') {
            const dbPath = path.join(process.cwd(), 'visitor_logs.json');
            let logs = [];

            if (fs.existsSync(dbPath)) {
                const existingData = fs.readFileSync(dbPath, 'utf8');
                try {
                    logs = JSON.parse(existingData);
                } catch (e) { }
            }

            logs.push(record);
            fs.writeFileSync(dbPath, JSON.stringify(logs, null, 2));
            console.log("✅ Visitor Logged Locally in visitor_logs.json:", record.ip);
        } else {
            // PRODUCTION LOGGING
            // Replace this with actual database inserts
            // e.g., await supabase.from('visitors').insert([record]);
            console.log("🌐 Production Visit Logged:", record);
        }

        return NextResponse.json({ success: true, message: "Telemetry recorded." });
    } catch (error) {
        console.error("Tracking API Error:", error);
        return NextResponse.json({ success: false, error: "Failed to record telemetry" }, { status: 500 });
    }
}
