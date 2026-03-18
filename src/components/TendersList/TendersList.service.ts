import { getApiBaseUrl } from "../../services/api"
import type { PostTenderSearchRequestBody, PostTenderSearchResponse } from "../../types"

const fetchTenders = async(): Promise<PostTenderSearchResponse> => {
    const baseApiUrl = getApiBaseUrl()
    const take = 10
    const skip = 0
    const body: PostTenderSearchRequestBody = { take, skip }
     
    const response = await fetch(`${baseApiUrl}/tenders/search`, {
        body: JSON.stringify(body),
        headers: { "Content-Type": "application/json" },
        method: 'POST'
    })

    return response.json()
}

export { fetchTenders }