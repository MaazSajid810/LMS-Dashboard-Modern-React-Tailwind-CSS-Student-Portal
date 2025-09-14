import { useState, useEffect } from "react";

export default function Library(){
  const [books, setBooks] = useState([]);

  useEffect(()=> {
    setBooks([
      { id:1, title:"Learning JS", author:"Someone", availableCopies:2 },
      { id:2, title:"Intro to Security", author:"X", availableCopies:0 }
    ]);
  },[]);

  const borrow = (id) => {
    setBooks(b => b.map(x => x.id===id ? {...x, availableCopies: Math.max(0,x.availableCopies-1)} : x));
    alert("Book borrowed (demo). You'll receive a due date notification 1 day before due.");
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Library</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {books.map(b=>(
          <div key={b.id} className="bg-white p-4 rounded shadow">
            <div className="font-semibold">{b.title}</div>
            <div className="text-sm text-gray-500">{b.author}</div>
            <div className="mt-3 flex items-center justify-between">
              <div className="text-sm">{b.availableCopies} copies</div>
              <button disabled={b.availableCopies===0} onClick={()=>borrow(b.id)} className={`btn-hero ${b.availableCopies? 'bg-brand' : 'bg-gray-300'}`}>Borrow</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
