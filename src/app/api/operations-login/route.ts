import {NextResponse} from "next/server";
// Shared access-word authentication created a shared owner identity and is disabled.
export async function POST(){return NextResponse.json({error:"Shared operations-word sign-in is disabled. Use your provisioned Ministry staff Google account."},{status:410,headers:{"Cache-Control":"no-store"}})}