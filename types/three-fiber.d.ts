import type { ThreeElements } from '@react-three/fiber'

declare module 'react' {
  namespace JSX {
    // Augments JSX with R3F elements; intentionally adds no members of its own
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface IntrinsicElements extends ThreeElements {}
  }
}
