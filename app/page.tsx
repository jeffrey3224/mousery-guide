"use client"

import { useEffect, useState } from "react"

type Park = {
  id: number;
  name: string;
  location: string;
  is_open: boolean;
}

type Ride = {
  id: string
  name: string
  is_open: boolean
  wait_time: number
  last_updated: string
}

type Land = {
  id: string
  name: string
  rides: Ride[]
}

type Queue = {
  lands: Land[];
}

type APIResponse = {
  park: Park | null,
  queue: Queue | null,
}

type ParkOption = {
  parkId: number
  parkName: string
}

export default function Home() {
  const [parkId, setParkId] = useState("2")
  const [data, setData] = useState<APIResponse>({ park: null, queue: null })
  const [allParks, setAllParks] = useState<ParkOption[]>([])
  const [loading, setLoading] = useState(false)

  const getAllParks = async () => {
    setLoading(true)
    try {
      const res = await fetch(`/api/parks`)
      const parks: ParkOption[] = await res.json()
      setAllParks(parks)
    } catch(error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  const getAttractionInfo = async (id: string) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/parks/${id}`)
      const json: APIResponse = await res.json()
      setData(json)
    } catch (error) {
      console.error("Failed to fetch park:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getAllParks()
  }, [])

  useEffect(() => {
    getAttractionInfo(parkId)
  }, [parkId])

  return (
    <main className="p-5 bg-gray-900 min-h-screen">
      <label className="text-white mr-3">Select Park:</label>
      <select
        value={parkId}
        onChange={(e) => setParkId(e.target.value)}
        className="mb-5 p-1 rounded"
      >
        {allParks.map((park) => (
          <option key={park.parkId} value={park.parkId}>
            {park.parkName}
          </option>
        ))}
      </select>

      {loading && <p className="text-white">Loading...</p>}

      <h1 className="text-white text-3xl mb-5">{data?.park?.name}</h1>

      {data?.queue?.lands.map((land) => (
        <div key={land.id} className="mb-5">
          <h2 className="text-white text-2xl mb-2">{land.name}</h2>
          <ul>
            {land.rides.map((ride) => (
              <li key={ride.id} className="text-gray-300">
                {ride.name} — {ride.is_open ? "Open" : "Closed"} — Wait: {ride.wait_time} min
              </li>
            ))}
          </ul>
        </div>
      ))}
    </main>
  )
}