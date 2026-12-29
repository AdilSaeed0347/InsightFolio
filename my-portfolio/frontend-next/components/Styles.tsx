// Plain <link> tags so each page loads only its own CSS, as before.
export default function Styles({ files }: { files: string[] }) {
  return (
    <>
      {[...files, "enhance"].map((f) => (
        // eslint-disable-next-line @next/next/no-css-tags
        <link key={f} rel="stylesheet" href={`/styles/${f}.css`} />
      ))}
    </>
  );
}
