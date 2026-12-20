import nodemailer from "nodemailer";

interface EmailPayload {
    name: string;
    email: string;
    phone: string;
    address: string;
    postNumber: string;
    city: string;
    paymentString: string;
    itemsString: string;
    notes: string;
}

function isEmailPayload(value: unknown): value is EmailPayload {
    return typeof value === "object" &&
        value !== null &&
        "name" in value && typeof value.name === "string" &&
        "email" in value && typeof value.email === "string" &&
        "phone" in value && typeof value.phone === "string" &&
        "address" in value && typeof value.address === "string" &&
        "postNumber" in value && typeof value.postNumber === "string" &&
        "city" in value && typeof value.city === "string" &&
        "paymentString" in value && typeof value.paymentString === "string" &&
        "itemsString" in value && typeof value.itemsString === "string" &&
        "notes" in value && typeof value.notes === "string";
}

export async function POST(req: Request) {
    let payload: unknown;
    try {
        payload = await req.json();
    } catch {
        return Response.json({ success: false, error: "Invalid request." }, { status: 400 });
    }

    if (!isEmailPayload(payload)) {
        return Response.json({ success: false, error: "Invalid request." }, { status: 400 });
    }

    const { name, email, phone, address, postNumber, city, paymentString, itemsString, notes } = payload;

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_APP_PASS,
        },
    });
    try {
        await transporter.verify();
    } catch (err: unknown) {
        console.error(err);
        return Response.json({
            success: false,
            error: err
        },
            {
                status: 502
            },
        )
    }

    const message = {
        from: process.env.GMAIL_USER,
        to: process.env.GMAIL_USER,
        subject: `Novo naročilo od ${name}`,
        text: [
            name,
            email,
            phone,
            address + ", " + postNumber + " " + city,
            `Izdelki: \n${itemsString}`,
            `Plačilo: ${paymentString}`,
            `Opombe: ${notes}`,
        ].join('\n'),
    };

    try {
        await transporter.sendMail(message);

        return Response.json(
            {
                success: true
            },
            { status: 200 },
        );
    } catch (err: unknown) {
        console.error(err);
        return Response.json(
            {
                success: false,
                error: err
            },
            { status: 500 },
        );
    }
}
