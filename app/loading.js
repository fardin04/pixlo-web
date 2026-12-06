// Skeleton shown while a route's content streams in.
export default function Loading() {
  return (
    <main className="page" aria-busy="true" aria-label="Loading">
      <div className="wrap">
        <div className="skel skel-line lg" />
        <div className="skel skel-line" />
        <div className="skel skel-line" />
        <div className="skel skel-line sm" />
      </div>
    </main>
  );
}
