import dbConnect from "@lib/dbConnect";
import Device from "@/models/Device";

export async function POST(request) {
  const data = await request.json();
  await dbConnect();
  const device = await Device.create({
    deviceId: data.deviceId,
    name: data.name,
    location: data.location,
    status: "offline",
  });
  return Response.json(device);
}
