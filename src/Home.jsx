import { useEffect, useState } from "react";
import "./App.css";
import RotatePhone from "./components/RotatePhone.jsx";

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  useEffect(() => {
    const lockLandscape = async () => {
      try {
        if (screen.orientation && screen.orientation.lock) {
          await screen.orientation.lock("landscape");
        }
      } catch (err) {
        console.log("Orientation lock non supportato");
      }
    };

    lockLandscape();
  }, []);

  return (
    <>
      {/**/}
      <RotatePhone />

      <div
        style={{ position: "relative", width: "100vw", height: "100vh" }}
        className="container"
      >
        <div className="home">
          {/* TITOLO */}
          <h1 className="title" data-text="CYBER ESCAPE">
            CYBER ESCAPE
          </h1>

          {/* CONTENUTO */}
          <div className="layout">
            {/* PUBBLICITÀ SINISTRA 
            <div className="ad">
              <img
                src="https://images.unsplash.com/photo-1542751110-97427bbecf20?q=80&w=1200"
              />
            </div>*/}

            {/* CENTRO */}
            <div className="center">
              {/* CARDS */}
              <div className="cards">
                <img className="card float1" src="/img_alien.png" alt="" />

                <img className="card float2" src="/img_spacecraft.png" alt="" />

                <img className="card float3" src="/img_alien.png" alt="" />
              </div>

              {/* BOTTONE */}
              <button className="playButton" onClick={openModal}>
                PLAY
              </button>
            </div>

            {/* PUBBLICITÀ DESTRA 
            <div className="ad">
              <img
                src="https://images.unsplash.com/photo-1511882150382-421056c89033?q=80&w=1200"
                alt=""
              />
            </div>*/}
            {showModal && (
              <div className="modal-overlay" onClick={closeModal}>
                <div
                  className="modal-card"
                  onClick={(event) => event.stopPropagation()}
                >
                  <div className="easy_game">
                    <button
                      className="playButton_game"
                      onClick={() => (window.location.href = "/game")}
                    >
                      PLAY
                    </button>
                  </div>
                  <div className="medium_game">
                    <button
                      className="playButton_game"
                      onClick={() => (window.location.href = "/game_medium")}
                    >
                      PLAY
                    </button>
                  </div>
                  <div className="hard_game">
                    <button
                      className="playButton_game"
                      onClick={() => (window.location.href = "/game_hard")}
                    >
                      PLAY
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
