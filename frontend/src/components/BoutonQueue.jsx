import { useState, useEffect, useRef } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import "./BoutonQueue.css";

export default function BoutonQueue({
  queue,
  setQueue,
  selectedTrackId,
  setSelectedTrackId,
  setIndiceChansonJouee,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const newQueue = Array.from(queue);
    const first = newQueue[0];
    const rest = newQueue.slice(1);

    const [moved] = rest.splice(result.source.index, 1);
    rest.splice(result.destination.index, 0, moved);

    setQueue([first, ...rest]);
  };

  const handlePlayTrack = (trackId) => {
    setSelectedTrackId(trackId);
    const trackIndex = queue.findIndex((t) => t.id_musique === trackId);
    if (trackIndex >= 0) {
      setIndiceChansonJouee(trackIndex);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="queue-container" ref={containerRef}>
      <button
        className={`queue-toggle ${isOpen ? "open" : ""}`}
        onClick={() => setIsOpen((prev) => !prev)}
        title="Afficher / Fermer la queue"
      >
        <i className="bi bi-list"></i>
        <span className="queue-count">{queue.length}</span>
      </button>

      <div className={`queue-panel ${isOpen ? "open" : ""}`}>
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="queue">
            {(provided) => (
              <ul
                {...provided.droppableProps}
                ref={provided.innerRef}
                className="queue-list"
              >
                {queue.map((track, index) => (
                  <Draggable
                    key={track.id_musique}
                    draggableId={track.id_musique.toString()}
                    index={index === 0 ? 0 : index - 1}
                    isDragDisabled={index === 0}
                  >
                    {(provided) => (
                      <li
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className={`queue-item ${
                          track.id_musique === selectedTrackId
                            ? "queue-item--current"
                            : ""
                        }`}
                        onClick={() => handlePlayTrack(track.id_musique)}
                      >
                        {track.titre} - {track.artiste}
                      </li>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </ul>
            )}
          </Droppable>
        </DragDropContext>
      </div>
    </div>
  );
}
