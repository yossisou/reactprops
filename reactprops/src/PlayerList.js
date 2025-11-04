import React from "react";
import players from "./players";
import Player from "./Player";

const PlayerList = () => {
  return (
    <div style={{ display: "flex" }}>
      {players.map((el, index) => (
        <Player el={el} />
      ))}
    </div>
  );
};

export default PlayerList;
