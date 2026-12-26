export function propertySlug(name: string) {
  return name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-")
}

export const basePath = "/real-estate/hacienda-pinilla"
export const propertyPath = (name: string) => basePath + "/" + propertySlug(name)
