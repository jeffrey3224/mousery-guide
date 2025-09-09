import { useEffect, useState } from "react"

type Ride = {
  id: string,
  name: string,
  is_open: boolean,
  wait_time: number,
  last_updated: string,
}

type Land = {
  id: string,
  name: string,
  rides: Ride[]
}

type APIResponse = {
  lands: Land[]
}

export default function Home() {

  const [data, setData] = useState<APIResponse>({ lands: [] })

  const getAttractionInfo  = async () => {
    try {
      const res = await fetch("/api/parks/6/queue_times.json");
      const data: APIResponse = await res.json();
      setData(data);
    }
    catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getAttractionInfo();
  }, []);

  return (
    <main>
      <h1>
        {data.lands[0]?.name}
      </h1>
    </main>
  )
}
