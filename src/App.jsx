import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Note from "./components/Note";
import CreateArea from "./components/CreateArea";
import db from "./db"
import { useLiveQuery } from "dexie-react-hooks";


function App() {
  const [status, setStatus] = useState("")
 
  const notes = useLiveQuery(() => db.notes.toArray())
    console.log(notes);
    

  async function addNote(title, content) {
    try {

      const id = await db.notes.add({ title, content });
      setStatus(`Note with title ${title} successfully saved. Got id ${id}`)

    }
    catch (error) {
      setStatus(`Failed to add Note ${error}`)
    }
    
  }
  const [noteList, setNoteList] = useState([]);

  function handleNoteAdd(expectedNoteItem) {
    // console.log("Recieved " + expectedData);
    const {title, content} = expectedNoteItem
    addNote(title, content)
    console.log(status);
    
    // setNoteList((prevList) => {
    //   return [expectedNoteItem, ...prevList];
    // });

  }

  function handleDelete(id) {

    db.notes.delete(id)

    // setNoteList(
    //   noteList.filter((item, index) => {
    //     return index !== id;
    //   })
    // );

  }

  return (
    <div>
      <Header />
      <CreateArea onAddNote={handleNoteAdd} />
      <div className="notes-container">
        {notes?.map((item, index) => {
          return (
            <Note
              id={item.id}
              onDelete={handleDelete}
              key={index}
              title={item.title}
              content={item.content}
            />
          );
        })}
      </div>
      <Footer />
    </div>
  );
}

export default App;
