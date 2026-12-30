/**
 * Runs `start` once, as soon as enough of the element is on screen.
 * `threshold` is how much of it: 0.3 means 30%. Returns a cleanup function.
 */
export function onceInView(
  element: Element,
  start: () => void,
  options: IntersectionObserverInit,
) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    start();
  }, options);
  observer.observe(element);
  return () => observer.disconnect();
}
