// Custom CSS Properties for React styles
declare namespace React {
  interface CSSProperties {
    [key: `--${string}`]: string | number;
  }
}