import { TenderItem } from "../TenderItem/TenderItem"
import { useInfiniteQuery } from "@tanstack/react-query"
import { fetchTenders } from "./TendersList.service"
import { useInView } from "react-intersection-observer"
import { useEffect } from "react"


const TendersList: React.FunctionComponent = () => {
    const { ref, inView  } = useInView( )
    const { data, error, fetchNextPage, hasNextPage, isError, isLoading } = useInfiniteQuery({
        queryKey: ['tenders'],
        queryFn: fetchTenders,
        staleTime: 10000,
        initialPageParam: 1,
        getNextPageParam: (lastPage, allPages) => {
            if (lastPage.results.length === 0) {
                return null 
            }
            return allPages.length + 1
        }
    })

    const pendingInteractionCount = data ? data.pages[0].pendingInteractionCount : 0
    const tenders = data ? data.pages.flatMap((page) => page.results) :  []
    
    useEffect(() => {
        if (hasNextPage && inView) {
            fetchNextPage()
        }
    }, [inView ])

    return <div className="flex flex-col gap-y-4">
        <h2 className="text-blue-400 font-bold">
            Appels d'offres: {pendingInteractionCount}
        </h2>

        <div className="flex flex-col gap-y-4">
            {tenders.map((tender, index) => (
                <TenderItem key={tender.id} position={index + 1} tender={tender} />)
            )}
            {tenders.length === 0 && <p className="text-green-600">All tenders have been reviewed. Congrats!</p>}
            {isLoading && <p>Loading...</p>}
            {isError && <p className="text-red-400">Something went wrong: {error.message}</p>}
            <div className="h-4" ref={ref}></div>
        </div>
    </div>
}

export { TendersList }