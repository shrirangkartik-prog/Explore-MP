
const BASE_URL = "https://en.wikipedia.org/api/rest_v1/page/summary";

export async function getDestination(destinationName) {
    try {
        const response = await fetch(
            `${BASE_URL}/${encodeURIComponent(destinationName)}`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch destination");
        }

        const data = await response.json();

        return data;

    } catch (error) {
        console.error("Destination API Error:", error);
        throw error;
    }
}
