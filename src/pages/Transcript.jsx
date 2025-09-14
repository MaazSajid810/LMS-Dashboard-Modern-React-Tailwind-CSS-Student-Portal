export default function Transcript(){
  const downloadTranscript = () => {
    window.open("/files/sample_result.pdf", "_blank");
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Transcript</h2>
      <div className="bg-white p-6 rounded shadow max-w-md">
        <p className="mb-4">You can download your consolidated transcript as a PDF.</p>
        <button onClick={downloadTranscript} className="btn-hero bg-brand">Download Transcript</button>
      </div>
    </div>
  );
}
