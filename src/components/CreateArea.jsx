import React, { useState } from "react";
import AddIcon from '@mui/icons-material/Add';
import { Fab, Zoom } from "@mui/material";
import { ZoomIn } from "@mui/icons-material";

function CreateArea(props) {
  const [title, setTitle] = "";
  const [note, setNote] = useState({
    title: "",
    content: "",
  });

  const [expand, setExpand] = useState(false)

  function handleChange(event) {

    const { name, value } = event.target

    setNote((prevValue) => {
      let newNote = {
        ...prevValue,
        [name]: value,
      }
      return newNote
    })

  }

  function handleClick() {

    if (note.content == "") {
      return
    }
    props.onAddNote(note);
    setNote({
      title: "",
      content: "",
    });
  }

  return (
    <div>
      <form onSubmit={(event) => (event.preventDefault())}>


        {expand ? <input
          value={note.title}
          onChange={handleChange}
          name="title"
          placeholder="Title"

        /> : ""}

        <textarea
          onChange={handleChange}
          value={note.content}
          name="content"
          placeholder="Take a note..."
          rows={expand ? "3" : "1"}
          onFocus={() => setExpand(true)}
        />

        {expand ? <Zoom in="true">
          <Fab
            className="fab"
            onClick={handleClick}
            sx={{
              "&:hover": { backgroundColor: "#3D3F5C" },
            }}
          >
            <AddIcon />
          </Fab>
        </Zoom> : ""}

      </form>
    </div>
  );
}

export default CreateArea;
