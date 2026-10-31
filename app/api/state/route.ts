import { getChatGPTUser } from '../../chatgpt-auth';
import { getDb } from '../../../db';
import { workspaces } from '../../../db/schema';
import { eq, and } from 'drizzle-orm';
import { workspaceSchema } from '../../validation';
export async function GET() {
  const user = await getChatGPTUser();
  if (!user) return Response.json({error:'Entre na sua conta.'},{status:401});
  const row = await getDb().select().from(workspaces).where(eq(workspaces.userId,user.userId)).get();
  return Response.json(row ? {data:JSON.parse(row.data),revision:row.revision} : {data:null,revision:0},{headers:{'Cache-Control':'no-store'}});
}
export async function PUT(request: Request) {
  const user = await getChatGPTUser();
  if (!user) return Response.json({error:'Entre na sua conta.'},{status:401});
  if(!request.headers.get('content-type')?.startsWith('application/json')) return Response.json({error:'Formato inválido.'},{status:415});
  const raw = await request.text();
  if(raw.length>1500000) return Response.json({error:'Arquivo muito grande.'},{status:413});
  let body; try {body=JSON.parse(raw)} catch {return Response.json({error:'Dados inválidos.'},{status:400})}
  const d=body.data;
  if(!workspaceSchema.safeParse(d).success||!Number.isInteger(body.revision)||body.revision<0) return Response.json({error:'Dados inválidos. Revise os campos e tente de novo.'},{status:400});
  const db=getDb();
  if(body.revision===0) {
    const row=await db.insert(workspaces).values({userId:user.userId,data:JSON.stringify(d),revision:1}).onConflictDoNothing().returning().get();
    if(row) return Response.json({revision:1});
  } else {
    const row=await db.update(workspaces).set({data:JSON.stringify(d),revision:body.revision+1}).where(and(eq(workspaces.userId,user.userId),eq(workspaces.revision,body.revision))).returning().get();
    if(row) return Response.json({revision:row.revision});
  }
  return Response.json({error:'Há alterações em outro dispositivo. Exporte uma cópia e recarregue antes de continuar.'},{status:409});
}
