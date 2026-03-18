import { getApiBaseUrl } from "../../services/api"
import type { PostDecisionStatusRequestBody } from "../../types"

const postDecision = async (requestBody: PostDecisionStatusRequestBody): Promise<void> => {
    const baseApiUrl = getApiBaseUrl()
        const response = await fetch(`${baseApiUrl}/interactions/decisionStatus`, { 
            body: JSON.stringify(requestBody),
            headers: {"Content-Type": "application/json", },
            method: 'POST'
        })
        
        return response.json()
}

export { postDecision }