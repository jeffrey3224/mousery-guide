// app/api/parks/[id]/route.ts
import { NextResponse } from 'next/server'

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const { id } = params

  if (!id || Array.isArray(id)) {
    return NextResponse.json({ error: 'Invalid park ID' }, { status: 400 })
  }

  try {

    const allParks = await fetch(`https://queue-times.com/parks.json`)
    if (!allParks.ok) throw new Error(`Failed to fetch park information ${allParks.status}`)
    const allParksData = await allParks.json()

    // Park info 

    const parkResponse = await fetch(`https://queue-times.com/parks/${id}.json`)
    if (!parkResponse.ok) throw new Error(`Failed to fetch park information ${parkResponse.status}`)
    const parkData = await parkResponse.json()

    // Queue times
    const response = await fetch(`https://queue-times.com/parks/${id}/queue_times.json`)
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
    const data = await response.json()

    const combinedData = {
      allParks: allParksData,
      park: parkData,
      queue: data,
    }

    return NextResponse.json(combinedData);
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 })
  }
}