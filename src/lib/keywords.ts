import images from "../bilder.json"

export const keywords = new Map<string, [string, string]>()


images.map((image) => {
    image.keywords.forEach((keyword) => {
        if (!keywords.has(keyword)) {
            keywords.set(keyword, ["", image.name])
        }
    })
})