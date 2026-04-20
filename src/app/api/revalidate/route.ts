import { type NextRequest, NextResponse } from 'next/server'
import { revalidateTag, revalidatePath } from 'next/cache'

export async function POST(request: NextRequest) {
  try {
    if (!process.env.PRISMIC_WEBHOOK_SECRET) {
      console.error('PRISMIC_WEBHOOK_SECRET não está configurado')
      return NextResponse.json(
        { message: 'Server configuration error' },
        { status: 500 }
      )
    }

    // Prismic sends the secret inside the JSON body, not as a header
    const body = await request.json()
    const secret = body?.secret

    if (secret !== process.env.PRISMIC_WEBHOOK_SECRET) {
      console.error('Secret inválido:', secret)
      return NextResponse.json(
        { message: 'Invalid secret token' },
        { status: 401 }
      )
    }

    // Log para debug
    console.log('Revalidando cache do Prismic...', new Date().toISOString())

    // Revalidar cache
    revalidateTag('prismic')
    revalidatePath('/', 'layout')

    return NextResponse.json({
      revalidated: true,
      now: Date.now(),
      message: 'Cache revalidated successfully',
    })
  } catch (error) {
    console.error('Erro na revalidação:', error)
    return NextResponse.json(
      { message: 'Internal server error', error: String(error) },
      { status: 500 }
    )
  }
}

// Opcional: GET para testar se a rota está funcionando
export async function GET() {
  return NextResponse.json({
    message: 'Revalidate endpoint is working',
    timestamp: new Date().toISOString(),
  })
}
