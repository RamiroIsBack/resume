// Team pages share one React app. The HTML entry says whose page it is (<div id="root" data-person="...">):
// index.html -> Ramiro (/equipo), equipo-caye.html -> Caye (/equipo/caye).
import * as ramiro from "./content";
import * as caye from "./content-caye";

export const PEOPLE = {
  ramiro: { content: ramiro, path: "/equipo", label: "Ramiro" },
  caye: { content: caye, path: "/equipo/caye", label: "Caye" },
};

export function currentPersonId() {
  if (typeof document === "undefined") return "ramiro";
  const id = document.getElementById("root")?.dataset.person;
  return PEOPLE[id] ? id : "ramiro";
}

export function currentContent() {
  return PEOPLE[currentPersonId()].content;
}
