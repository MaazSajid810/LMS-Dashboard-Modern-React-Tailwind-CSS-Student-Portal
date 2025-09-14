export default function Results(){
  const results = [
    { id:1, course:"CS101", grade: "A", file: "/files/sample_result.pdf" },
    { id:2, course:"AI201", grade: "B+", file: "/files/sample_result.pdf" }
  ];

  const download = (file) => {
    // open in new tab - backend should provide file URL
    window.open(file, "_blank");
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Results</h2>
      <div className="space-y-3">
        {results.map(r=>(
          <div key={r.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
            <div>
              <div className="font-medium">{r.course}</div>
              <div className="text-sm text-gray-500">Grade: {r.grade}</div>
            </div>
            <div>
              <button onClick={()=>download(r.file)} className="btn-hero bg-brand">Download</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
