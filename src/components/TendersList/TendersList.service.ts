import { getApiBaseUrl } from "../../services/api"
import type { PostTenderSearchRequestBody, PostTenderSearchResponse } from "../../types"
import { TENDERS_LIMIT } from "./TendersList.constants"

const fetchTenders = async({ pageParam = 1 }): Promise<PostTenderSearchResponse> => {
    const baseApiUrl = getApiBaseUrl()
    const skip = pageParam === 1 ? 0 : (pageParam - 1) * TENDERS_LIMIT
    const body: PostTenderSearchRequestBody = { take: TENDERS_LIMIT, skip }
     
    const response = await fetch(`${baseApiUrl}/tenders/search`, {
        body: JSON.stringify(body),
        headers: { "Content-Type": "application/json" },
        method: 'POST'
    })

    return response.json()
}

export { fetchTenders }