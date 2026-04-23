"use client";

import Clock from "./1Clock.jsx";
import App from "./2Profil/2App.jsx";
import StoryTray from "./3StoryTray.jsx";

export default function Pure() {
  return (
    <>
      <Clock time={new Date()} />
      <App />
      <StoryTray />
    </>
  );
}
