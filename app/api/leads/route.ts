import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  
  // Aqui você integraria com um serviço de e-mail ou banco de dados
  console.log("Lead B2B Recebido:", body);

  return NextResponse.json({ success: true });
}