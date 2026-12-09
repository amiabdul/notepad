import { useState } from "react";

function Notepad() {
  const [notes, setNote] = useState([]);
  const [text, setText] = useState("");

  function handleText(e) {
    setText(e.target.value);
    // setText("");
  }
  function handleNote() {
    // document.querySelector("#text").2 = "";

    // const newNote = document.querySelector("#text").value;
    if (!text) return;
    setNote((prevNote) => [...prevNote, text]);
    setText("");
  }

  function showNote(index) {
    const noteValue = document.querySelectorAll(".listNote");

    noteValue.forEach((newValue, id) => {
      if (id === index && newValue.style.visibility === "hidden") {
        console.log(newValue);

        return (newValue.style.visibility = "visible");
      }
    });
  }
  function hideNote(index) {
    // setNote((prevNote) => prevNote.filter((_, id) => id !== index));
    const noteValue = document.querySelectorAll(".listNote");

    noteValue.forEach((newValue, id) => {
      if (id === index) {
        console.log(newValue);

        return (newValue.style.visibility = "hidden");
      }
    });
  }
  //
  //
  return (
    <>
      <div className="container">
        <div className="conatinerInput">
          <input type="text" onChange={handleText} value={text} id="text" />
          <button onClick={handleNote}>Add to Note</button>
        </div>

        <div className="note">
          {notes.map((note, index) => {
            return (
              <div key={index} className="noteValues">
                <div className="listNote">{note}</div>
                <p className="noteLength">count is {note.length}</p>
                <span className="btn">
                  <button onClick={() => showNote(index)}>show</button>
                  <button onClick={() => hideNote(index)}>hide</button>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
export default Notepad;

//claude solution
// import { useState } from "react";

// function Notepad() {
//   const [notes, setNotes] = useState([]);
//   const [text, setText] = useState("");

//   function addNote() {
//     if (!text.trim()) return;
//     setNotes((prev) => [...prev, { id: Date.now(), text, hidden: false }]);
//     setText("");
//   }

//   function toggleNote(id) {
//     setNotes((prev) =>
//       prev.map((note) =>
//         note.id === id ? { ...note, hidden: !note.hidden } : note,
//       ),
//     );
//   }

//   return (
//     <div className="container">
//       <input
//         type="text"
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//       />
//       <button onClick={addNote}>Add to Note</button>

//       {notes.map((note) => (
//         <div key={note.id}>
//           {!note.hidden && (
//             <>
//               <p>{note.text}</p>
//               <p>Characters: {note.text.length}</p>
//             </>
//           )}
//           <button onClick={() => toggleNote(note.id)}>
//             {note.hidden ? "Show" : "Hide"}
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Notepad;
