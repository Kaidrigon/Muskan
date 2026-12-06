
type BagArtworkProps = {
  color: string;
};

export default function BagArtwork({ color }: BagArtworkProps) {
  return (
    <div
      aria-hidden="true"
      style={{
        width: "100%",
        height: "100%",
        background: color,
      }}
    />
  );
}
