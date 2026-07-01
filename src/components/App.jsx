import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import CreateArea from "./CreateArea";

function App() {
  const [noteList, setNoteList] = useState([]);

  //this function is expected to recieve data from
  function handleNoteAdd(expectedNoteItem) {
    // console.log("Recieved " + expectedData);
    setNoteList((prevList) => {
      return [expectedNoteItem, ...prevList];
    });
  }

  function handleDelete(id) {
    setNoteList(
      noteList.filter((item, index) => {
        return index !== id;
      })
    );
  }

  // console.log(noteList);

  return (
    <div>
      <Header />
      <CreateArea onAddNote={handleNoteAdd} />
      {noteList.map((item, index) => {
        return (
          <Note
            id={index}
            onDelete={handleDelete}
            key={index}
            title={item.title}
            content={item.content}
          />
        );
      })}

      <Footer />
    </div>
  );
}

export default App;
