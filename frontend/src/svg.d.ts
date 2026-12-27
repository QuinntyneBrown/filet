/** SVG files brought in as text with `with { loader: 'text' }`. */
declare module '*.svg' {
  const content: string;
  export default content;
}
