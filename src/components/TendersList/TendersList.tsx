import { TenderItem } from "../TenderItem/TenderItem"
import { useQuery } from "@tanstack/react-query"
import { fetchTenders } from "./TendersList.service"


const TendersList: React.FunctionComponent = () => {
    const { data, error, isError, isLoading } = useQuery({
        queryKey: ['tenders'],
        queryFn: fetchTenders
    })
 
    return <div className="flex flex-col gap-y-4">
        <h2 className="text-blue-400 font-bold">
            Appels d'offres{data && data.pendingInteractionCount ? `: ${data.pendingInteractionCount}` : ''}
        </h2>

        <div className="flex flex-col gap-y-4">
            {data && data.results.map((tender, index) => (
                <TenderItem key={tender.id} position={index + 1} tender={tender} />)
            )}
            {isLoading && <p>Loading...</p>}
            {isError && <p className="text-red-400">Something went wrong: {error.message}</p>}
        </div>
    </div>
}

export { TendersList }