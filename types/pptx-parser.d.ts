declare module "pptx-parser" {
  interface Slide {
    [key: string]: any
  }
  interface Presentation {
    slides: Slide[]
  }
  export function parse(buffer: Uint8Array): Promise<Presentation>
}